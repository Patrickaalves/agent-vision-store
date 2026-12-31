//! O plugin Git: as mudanças e o grafo dos commits, só para leitura. Quem lê o repositório é o daemon, com o escopo `files:read`.
//!
//! - **As ferramentas são só da tela** (`ui/git.html`): os agents já têm o próprio git.
//! - **Até [`MAX_CALLS`] pedidos de uma vez**, somando tudo o que está em andamento: o daemon recusa acima de 8 por plugin.
//! - **A resposta cabe numa linha do protocolo.** O daemon descarta uma linha acima de 1 MiB sem responder, e a tela esperaria até o prazo.
//! - **A saída padrão é do protocolo.** Nada de `println!`.
mod layout;

use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::{Condvar, Mutex, MutexGuard};

use av_plugin_sdk::{ApiResponse, Context, Error, Init, Plugin, ToolResult};
use layout::{Commit, Tips, layout};
use serde::{Deserialize, Serialize};
use serde_json::{Map, Value, json};

const UI_URI: &str = "ui://git/git.html";
const MAX_COMMITS: u64 = 2000;
const MAX_ROOTS: usize = 100;
const MAX_CALLS: usize = 6;
const MAX_REPLY: usize = 900 * 1024;
const SLACK: usize = 64 * 1024;

/// As preferências da tela, em `view.json`.
#[derive(Clone, Default, Serialize, Deserialize)]
#[serde(default)]
struct View {
    /// A pasta ou o espaço (`ws:<id>`) fixado pelo usuário; `None` segue o app.
    fixed: Option<String>,
    /// O grafo mostra todas as branches.
    all: bool,
    /// `changes`, `graph` e o id de cada projeto recolhido nas mudanças.
    closed: Vec<String>,
    /// A parte da altura que fica com as mudanças; `None` se o usuário não arrastou a divisória.
    split: Option<f64>,
    /// O projeto que o grafo mostra em cada espaço (`ws:<id>`).
    graphs: BTreeMap<String, String>,
}

impl View {
    /// Só guarda o que a tela pode mandar.
    fn checked(mut self) -> Result<Self, String> {
        if self.fixed.as_deref().is_some_and(|fixed| !is_view(fixed)) {
            return Err("`fixed` inválido".into());
        }
        self.closed.retain(|part| part == "changes" || part == "graph" || is_id(part));
        self.closed.drain(..self.closed.len().saturating_sub(200));
        self.split = self.split.filter(|split| *split > 0.0 && *split < 1.0);
        self.graphs.retain(|space, project| is_view(space) && is_id(project));
        while self.graphs.len() > 200 {
            self.graphs.pop_first();
        }
        Ok(self)
    }
}

#[derive(Serialize, Deserialize)]
struct Project {
    id: String,
    name: String,
    path: String,
}

#[derive(Serialize, Deserialize)]
struct Workspace {
    id: String,
    name: String,
    projects: Vec<String>,
}

#[derive(Default, Deserialize)]
#[serde(default)]
struct Info {
    branch: Option<String>,
    upstream: Option<String>,
    ahead: u64,
    behind: u64,
}

#[derive(Deserialize)]
struct Status {
    git: bool,
    files: Vec<Value>,
    #[serde(default)]
    truncated: bool,
}

#[derive(Deserialize)]
struct History {
    tips: String,
    /// `None` quando nada mudou desde `known`.
    commits: Option<Vec<Commit>>,
    #[serde(default)]
    more: bool,
    #[serde(flatten)]
    named: Tips,
}

#[derive(Serialize)]
struct Drawn {
    #[serde(flatten)]
    commit: Commit,
    #[serde(flatten)]
    row: layout::Row,
}

/// Os ids vão no caminho da rota: nada além de hexadecimal passa.
fn is_id(id: &str) -> bool {
    id.len() == 36 && id.bytes().all(|b| matches!(b, b'0'..=b'9' | b'a'..=b'f' | b'-'))
}

fn is_view(id: &str) -> bool {
    is_id(id.strip_prefix("ws:").unwrap_or(id))
}

fn is_commit(id: &str) -> bool {
    id.len() == 40 && id.bytes().all(|b| matches!(b, b'0'..=b'9' | b'a'..=b'f'))
}

/// O campo `key` do pedido, se `valid`.
fn id<'a>(args: &'a Value, key: &str, valid: fn(&str) -> bool) -> Result<&'a str, String> {
    args[key].as_str().filter(|id| valid(id)).ok_or_else(|| format!("`{key}` inválido"))
}

fn lock<T>(value: &Mutex<T>) -> MutexGuard<'_, T> {
    value.lock().unwrap_or_else(|e| e.into_inner())
}

fn ok(reply: Result<ApiResponse, Error>) -> Result<Value, String> {
    let reply = reply.map_err(|e| e.message)?;
    if reply.status == 200 {
        return Ok(reply.body);
    }
    Err(reply.body["error"].as_str().map_or_else(|| format!("O agent-vision respondeu {}.", reply.status), str::to_owned))
}

fn read<T: for<'a> Deserialize<'a>>(body: Value) -> Result<T, String> {
    serde_json::from_value(body).map_err(|e| format!("O agent-vision respondeu fora do formato: {e}"))
}

/// Com o acesso limitado a alguns projetos, a lista é negada: a tela usa o projeto que o app disser.
fn list<T: for<'a> Deserialize<'a>>(reply: Result<ApiResponse, Error>) -> Result<Vec<T>, String> {
    let reply = reply.map_err(|e| e.message)?;
    if reply.status == 200 { read(reply.body) } else { Ok(Vec::new()) }
}

/// O peso de um valor na resposta: o texto vai escapado duas vezes, aqui e no protocolo.
fn weight(value: &Value) -> usize {
    Value::String(value.to_string()).to_string().len()
}

/// Corta a lista no que cabe em `room`. Devolve se cortou e o que sobrou.
fn fit(items: &mut Vec<Value>, mut room: usize) -> (bool, usize) {
    for at in 0..items.len() {
        match room.checked_sub(weight(&items[at])) {
            Some(left) => room = left,
            None => {
                items.truncate(at);
                return (true, room);
            }
        }
    }
    (false, room)
}

/// Os repositórios dividem a resposta: os menores primeiro, e o que sobra deles fica para os grandes. Um enorme não esconde os outros.
fn share(repos: &mut [Value]) {
    let count = |repo: &Value| repo["files"].as_array().map_or(0, Vec::len);
    let mut by_size: Vec<&mut Value> = repos.iter_mut().collect();
    by_size.sort_by_key(|repo| count(repo));
    let mut left = MAX_REPLY - SLACK;
    let total = by_size.len();
    for (i, repo) in by_size.into_iter().enumerate() {
        let part = left / (total - i);
        let Some(files) = repo["files"].as_array_mut() else { continue };
        let (cut, room) = fit(files, part);
        left -= part - room;
        if cut {
            repo["truncated"] = json!(true);
        }
    }
}

fn load(path: &Path) -> View {
    let Ok(raw) = fs::read(path) else { return View::default() };
    serde_json::from_slice(&raw).unwrap_or_else(|_| {
        // Ilegível: fica ao lado, para o usuário recuperar.
        let _ = fs::rename(path, path.with_extension("json.ilegivel"));
        View::default()
    })
}

fn refresh_secs(config: &Map<String, Value>) -> u64 {
    match config.get("refresh_secs") {
        Some(value) if *value == "0" || *value == 0 => 0,
        Some(value) if *value == "15" || *value == 15 => 15,
        _ => 5,
    }
}

#[derive(Default)]
struct Saved {
    file: PathBuf,
    view: View,
}

#[derive(Default)]
struct Git {
    saved: Mutex<Saved>,
    /// Pedidos em andamento no daemon.
    calls: Mutex<usize>,
    free: Condvar,
}

/// Uma vaga entre os pedidos ao daemon, devolvida ao sair de cena.
struct Turn<'a>(&'a Git);

impl Drop for Turn<'_> {
    fn drop(&mut self) {
        *lock(&self.0.calls) -= 1;
        self.0.free.notify_one();
    }
}

impl Git {
    fn get(&self, ctx: &Context, path: &str, query: Option<Value>) -> Result<ApiResponse, Error> {
        let mut calls = self.free.wait_while(lock(&self.calls), |calls| *calls >= MAX_CALLS).unwrap_or_else(|e| e.into_inner());
        *calls += 1;
        drop(calls);
        let _turn = Turn(self);
        ctx.api("GET", path, query, None)
    }

    /// Vários caminhos ao mesmo tempo, com as respostas na ordem deles.
    fn get_all(&self, ctx: &Context, paths: &[String]) -> Vec<Result<ApiResponse, Error>> {
        let next = AtomicUsize::new(0);
        let work = || {
            let mut done = Vec::new();
            while let Some((at, path)) = Some(next.fetch_add(1, Ordering::Relaxed)).and_then(|at| Some((at, paths.get(at)?))) {
                done.push((at, self.get(ctx, path, None)));
            }
            done
        };
        let mut replies: Vec<_> = std::thread::scope(|scope| {
            let workers: Vec<_> = (0..MAX_CALLS.min(paths.len())).map(|_| scope.spawn(work)).collect();
            workers.into_iter().flat_map(|worker| worker.join().unwrap_or_default()).collect()
        });
        replies.sort_by_key(|(at, _)| *at);
        replies.into_iter().map(|(_, reply)| reply).collect()
    }

    fn run(&self, ctx: &Context, name: &str, args: Value) -> Result<Value, String> {
        match name {
            "state" => {
                let mut replies = self.get_all(ctx, &["/api/projects".into(), "/api/workspaces".into()]).into_iter();
                let mut next = || replies.next().unwrap_or_else(|| Err(Error::new("a consulta parou")));
                let (projects, workspaces) = (list::<Project>(next())?, list::<Workspace>(next())?);
                Ok(json!({ "projects": projects, "workspaces": workspaces, "view": lock(&self.saved).view, "refresh": refresh_secs(&ctx.config()) }))
            }
            "save_view" => {
                let view = serde_json::from_value::<View>(args).map_err(|e| e.to_string())?.checked()?;
                let mut saved = lock(&self.saved);
                let temp = saved.file.with_extension("json.tmp");
                let text = serde_json::to_vec(&view).map_err(|e| e.to_string())?;
                fs::write(&temp, text).and_then(|()| fs::rename(&temp, &saved.file)).map_err(|e| e.to_string())?;
                saved.view = view;
                Ok(json!({}))
            }
            "status" => self.status(ctx, &args),
            "graph" => self.graph(ctx, &args),
            "commit" => {
                let path = format!("/api/projects/{}/commits/{}", id(&args, "project", is_id)?, id(&args, "id", is_commit)?);
                let mut body = ok(self.get(ctx, &path, None))?;
                if let Some(files) = body["files"].as_array_mut()
                    && fit(files, MAX_REPLY - SLACK).0
                {
                    body["truncated"] = json!(true);
                }
                Ok(body)
            }
            _ => Err("Ferramenta desconhecida.".into()),
        }
    }

    fn status(&self, ctx: &Context, args: &Value) -> Result<Value, String> {
        let projects: Vec<&str> = args["projects"].as_array().map(|ids| ids.iter().take(MAX_ROOTS).map(|id| id.as_str().unwrap_or_default()).collect()).unwrap_or_default();
        if projects.is_empty() || !projects.iter().all(|id| is_id(id)) {
            return Err("`projects` inválido".into());
        }
        let paths: Vec<String> = projects.iter().flat_map(|id| ["file-status", "git"].map(|what| format!("/api/projects/{id}/{what}"))).collect();
        let mut replies = self.get_all(ctx, &paths).into_iter();
        let mut repos: Vec<Value> = projects
            .into_iter()
            .map(|project| {
                let mut next = || ok(replies.next().unwrap_or_else(|| Err(Error::new("a consulta parou"))));
                let (status, info) = (next(), next());
                let repo = || -> Result<Value, String> {
                    let Status { git, files, truncated } = read(status?)?;
                    let Info { branch, upstream, ahead, behind } = read::<Option<Info>>(info?)?.unwrap_or_default();
                    Ok(json!({ "project": project, "git": git, "files": files, "truncated": truncated, "branch": branch, "upstream": upstream, "ahead": ahead, "behind": behind }))
                };
                // Um repositório que não dá para ler leva o próprio erro e não esconde os outros.
                repo().unwrap_or_else(|error| json!({ "project": project, "git": true, "files": [], "error": error }))
            })
            .collect();
        share(&mut repos);
        Ok(json!({ "repos": repos }))
    }

    fn graph(&self, ctx: &Context, args: &Value) -> Result<Value, String> {
        let path = format!("/api/projects/{}/history", id(args, "project", is_id)?);
        let limit = args["limit"].as_u64().filter(|limit| *limit > 0).unwrap_or(100).min(MAX_COMMITS);
        let mut query = json!({ "all": args["all"] == true, "limit": limit });
        if let Some(known) = args["known"].as_str().filter(|known| !known.is_empty()) {
            query["known"] = json!(known);
        }
        let Some(History { tips, commits, more, named }) = read::<Option<History>>(ok(self.get(ctx, &path, Some(query)))?)? else {
            return Ok(json!({ "git": false }));
        };
        let Some(commits) = commits else { return Ok(json!({ "git": true, "same": true })) };
        let rows = layout(&commits, &named);
        let commits: Vec<Drawn> = commits.into_iter().zip(rows).map(|(commit, row)| Drawn { commit, row }).collect();
        let Tips { head, branch, upstream, base } = named;
        Ok(json!({ "git": true, "tips": tips, "more": more && limit < MAX_COMMITS, "head": head, "branch": branch, "upstream": upstream, "base": base, "commits": commits }))
    }
}

/// Só da tela (`visibility: ["app"]`).
fn tool(name: &str, description: &str, properties: Value, required: &[&str]) -> Value {
    json!({
        "name": name, "description": description, "inputSchema": { "type": "object", "properties": properties, "required": required },
        "_meta": { "ui": { "resourceUri": UI_URI, "visibility": ["app"] } },
    })
}

fn catalog() -> Value {
    let (text, flag, number, texts) = (json!({ "type": "string" }), json!({ "type": "boolean" }), json!({ "type": "integer" }), json!({ "type": "array", "items": { "type": "string" } }));
    json!([
        tool("state", "Projetos, espaços de trabalho e preferências da tela.", json!({}), &[]),
        tool(
            "save_view",
            "Guarda as preferências da tela.",
            json!({ "fixed": { "type": ["string", "null"] }, "all": flag, "closed": texts, "split": { "type": ["number", "null"] }, "graphs": { "type": "object" } }),
            &["fixed", "all", "closed", "split", "graphs"],
        ),
        tool("status", "A branch e os arquivos mudados desde o último commit, de um ou mais projetos.", json!({ "projects": texts }), &["projects"]),
        tool("graph", "O histórico com as trilhas do grafo.", json!({ "project": text, "all": flag, "limit": number, "known": text }), &["project", "all", "limit"]),
        tool("commit", "A mensagem e os arquivos de um commit.", json!({ "project": text, "id": text }), &["project", "id"]),
    ])
}

impl Plugin for Git {
    fn initialize(&self, _: &Context, init: Init) -> Result<Map<String, Value>, Error> {
        let file = init.data_dir.join("view.json");
        *lock(&self.saved) = Saved { view: load(&file), file };
        Ok(Map::from_iter([("name".to_owned(), json!("Git"))]))
    }

    fn extension(&self, _: &Context, method: &str, params: &Value) -> Option<Result<Value, Error>> {
        Some(match method {
            // Os tipos do SDK em Rust não têm `_meta`: o catálogo vai em JSON.
            "tools/list" => Ok(json!({ "tools": catalog() })),
            "ui/render" if params["id"] == "graph" => Ok(json!({ "text": "", "blocks": [{ "type": "mcp_app", "uri": UI_URI, "title": "Git", "full_bleed": true }] })),
            "ui/render" | "ui/action" => Err(Error::invalid_params("Ação desconhecida.")),
            "resources/read" if params["uri"] == UI_URI => Ok(json!({ "contents": [{ "uri": UI_URI, "mimeType": "text/html;profile=mcp-app", "file": "ui/git.html" }] })),
            _ => return None,
        })
    }

    fn call_tool(&self, ctx: &Context, name: &str, args: Value) -> Result<ToolResult, Error> {
        let reply = self.run(ctx, name, args).and_then(|value| {
            // A que ainda assim não cabe vira um erro: a tela não fica esperando até o prazo.
            if weight(&value) > MAX_REPLY + SLACK { Err("A resposta é grande demais para mostrar.".into()) } else { Ok(value.to_string()) }
        });
        Ok(reply.map_or_else(ToolResult::error, ToolResult::text))
    }
}

fn main() -> std::io::Result<()> {
    av_plugin_sdk::run(Git::default())
}
