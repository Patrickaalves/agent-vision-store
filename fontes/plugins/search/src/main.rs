//! O plugin Pesquisar: a ponte entre a tela (`ui/search.html`) e o daemon, que lê e troca o texto dos arquivos.
//!
//! - **Ele não vê os arquivos.** Pede a pesquisa e a troca ao daemon, com os escopos `files:search` e `files:replace`.
//! - **As ferramentas são só da tela**: os agents já têm a própria busca.
//! - **A saída padrão é do protocolo.** Nada de `println!`.
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::{Mutex, MutexGuard};

use av_plugin_sdk::{ApiResponse, Context, Error, Init, Plugin, ToolResult};
use serde::{Deserialize, Serialize};
use serde_json::{Map, Value, json};

const UI_URI: &str = "ui://search/search.html";

/// As preferências da tela, em `view.json`.
#[derive(Clone, Default, Serialize, Deserialize)]
#[serde(default)]
struct View {
    /// Um projeto, um espaço de trabalho (`ws:<id>`), todos (`all`) ou, com `None`, onde o app estiver.
    fixed: Option<String>,
    match_case: bool,
    whole_word: bool,
    regex: bool,
    preserve_case: bool,
    tree: bool,
    include: String,
    exclude: String,
}

/// As opções de uma pesquisa, como a tela manda.
#[derive(Deserialize)]
struct Query {
    project: String,
    #[serde(default)]
    text: String,
    #[serde(default)]
    regex: bool,
    #[serde(default)]
    match_case: bool,
    #[serde(default)]
    whole_word: bool,
    #[serde(default)]
    preserve_case: bool,
    #[serde(default)]
    include: String,
    #[serde(default)]
    exclude: String,
    replacement: Option<String>,
    #[serde(default)]
    files: Value,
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

/// O id vai no caminho da rota: nada além de hexadecimal passa.
fn is_id(id: &str) -> bool {
    id.len() == 36 && id.bytes().all(|b| matches!(b, b'0'..=b'9' | b'a'..=b'f' | b'-'))
}

impl Query {
    fn path(&self, action: &str) -> Result<String, String> {
        if is_id(&self.project) { Ok(format!("/api/projects/{}/{action}", self.project)) } else { Err("`project` inválido".into()) }
    }
    fn search(&self, config: &Map<String, Value>) -> Value {
        let always = config.get("exclude").and_then(Value::as_str).unwrap_or_default();
        let exclude = [self.exclude.as_str(), always].into_iter().filter(|p| !p.is_empty()).collect::<Vec<_>>().join(",");
        json!({ "text": self.text, "regex": self.regex, "match_case": self.match_case, "whole_word": self.whole_word, "include": self.include, "exclude": exclude })
    }
    fn replacement(&self) -> Value {
        json!({ "text": self.replacement.as_deref().unwrap_or_default(), "preserve_case": self.preserve_case })
    }
}

#[derive(Default)]
struct Search {
    saved: Mutex<Saved>,
}

#[derive(Default)]
struct Saved {
    file: PathBuf,
    view: View,
}

fn load(path: &Path) -> View {
    let Ok(raw) = fs::read(path) else { return View::default() };
    serde_json::from_slice(&raw).unwrap_or_else(|_| {
        // Ilegível: fica ao lado, para o usuário recuperar.
        let _ = fs::rename(path, path.with_extension("json.ilegivel"));
        View::default()
    })
}

fn ok(reply: Result<ApiResponse, Error>) -> Result<Value, String> {
    let reply = reply.map_err(|e| e.message)?;
    if reply.status == 200 { return Ok(reply.body); }
    Err(reply.body["error"].as_str().map_or_else(|| format!("O agent-vision respondeu {}.", reply.status), str::to_owned))
}

fn list<T: for<'a> Deserialize<'a>>(reply: ApiResponse) -> Vec<T> {
    if reply.status == 200 { serde_json::from_value(reply.body).unwrap_or_default() } else { vec![] }
}

impl Search {
    fn saved(&self) -> MutexGuard<'_, Saved> {
        self.saved.lock().unwrap_or_else(|e| e.into_inner())
    }

    fn run(&self, ctx: &Context, name: &str, args: Value) -> Result<Value, String> {
        let query = |args| serde_json::from_value::<Query>(args).map_err(|e| e.to_string());
        match name {
            "state" => {
                let (projects, spaces) = std::thread::scope(|s| {
                    let spaces = s.spawn(|| ctx.get("/api/workspaces"));
                    (ctx.get("/api/projects"), spaces.join().unwrap_or_else(|_| Err(Error::new("a consulta parou"))))
                });
                // Com o acesso limitado a alguns projetos, a lista é negada: a tela usa o projeto que o app disser.
                let (projects, spaces) = (projects.map_err(|e| e.message)?, spaces.map_err(|e| e.message)?);
                let typing = !matches!(ctx.config().get("while_typing"), Some(v) if v == false || v == "false");
                Ok(json!({ "projects": list::<Project>(projects), "workspaces": list::<Workspace>(spaces), "view": self.saved().view, "while_typing": typing }))
            }
            "save_view" => {
                let next: View = serde_json::from_value(args).map_err(|e| e.to_string())?;
                if next.fixed.as_deref().is_some_and(|f| f != "all" && !is_id(f.strip_prefix("ws:").unwrap_or(f))) {
                    return Err("`fixed` inválido".into());
                }
                let mut saved = self.saved();
                let temp = saved.file.with_extension("json.tmp");
                let text = serde_json::to_vec(&next).map_err(|e| e.to_string())?;
                fs::write(&temp, text).and_then(|()| fs::rename(&temp, &saved.file)).map_err(|e| e.to_string())?;
                saved.view = next;
                Ok(json!({}))
            }
            "search" => {
                let q = query(args)?;
                let mut body = json!({ "search": q.search(&ctx.config()) });
                if q.replacement.is_some() { body["replacement"] = q.replacement(); }
                ok(ctx.post(&q.path("search")?, body))
            }
            "replace" => {
                let q = query(args)?;
                ok(ctx.post(&q.path("replace")?, json!({ "search": q.search(&ctx.config()), "replacement": q.replacement(), "files": q.files })))
            }
            _ => Err("Ferramenta desconhecida.".into()),
        }
    }
}

/// Só da tela (`visibility: ["app"]`): os agents já têm a própria busca.
fn tool(name: &str, description: &str, schema: Value) -> Value {
    json!({ "name": name, "description": description, "inputSchema": schema, "_meta": { "ui": { "resourceUri": UI_URI, "visibility": ["app"] } } })
}

fn catalog() -> Value {
    let (s, b) = (json!({ "type": "string" }), json!({ "type": "boolean" }));
    let props = |extra: Value| {
        let mut all = json!({ "match_case": b, "whole_word": b, "regex": b, "preserve_case": b, "tree": b, "include": s, "exclude": s });
        if let (Some(all), Value::Object(extra)) = (all.as_object_mut(), extra) {
            all.extend(extra);
        }
        all
    };
    let files = json!({ "type": "array", "items": { "type": "object", "properties": { "path": s, "revision": s, "matches": { "type": "array", "items": { "type": "integer" } } }, "required": ["path", "revision", "matches"] } });
    json!([
        tool("state", "Projetos, espaços de trabalho e preferências da tela.", json!({ "type": "object", "properties": {}, "required": [] })),
        tool("save_view", "Guarda as preferências da tela.", json!({ "type": "object", "properties": props(json!({ "fixed": { "type": ["string", "null"] } })), "required": ["fixed", "match_case", "whole_word", "regex", "preserve_case", "tree", "include", "exclude"] })),
        tool("search", "Pesquisa no texto dos arquivos do projeto.", json!({ "type": "object", "properties": props(json!({ "project": s, "text": s, "replacement": s })), "required": ["project", "text"] })),
        tool("replace", "Substitui as ocorrências escolhidas de uma pesquisa.", json!({ "type": "object", "properties": props(json!({ "project": s, "text": s, "replacement": s, "files": files })), "required": ["project", "text", "replacement", "files"] })),
    ])
}

impl Plugin for Search {
    fn initialize(&self, _: &Context, init: Init) -> Result<Map<String, Value>, Error> {
        let file = init.data_dir.join("view.json");
        *self.saved() = Saved { view: load(&file), file };
        Ok(Map::from_iter([("name".to_owned(), json!("Pesquisar"))]))
    }

    fn extension(&self, _: &Context, method: &str, params: &Value) -> Option<Result<Value, Error>> {
        Some(match method {
            // Os tipos do SDK em Rust não têm `_meta`: o catálogo vai em JSON.
            "tools/list" => Ok(json!({ "tools": catalog() })),
            "ui/render" if params["id"] == "search" => Ok(json!({ "text": "", "blocks": [{ "type": "mcp_app", "uri": UI_URI, "title": "Pesquisar", "full_bleed": true }] })),
            "resources/read" if params["uri"] == UI_URI => Ok(json!({ "contents": [{ "uri": UI_URI, "mimeType": "text/html;profile=mcp-app", "file": "ui/search.html" }] })),
            "ui/render" | "ui/action" => Err(Error::invalid_params("Ação desconhecida.")),
            _ => return None,
        })
    }
        fn call_tool(&self, ctx: &Context, name: &str, args: Value) -> Result<ToolResult, Error> {
        Ok(self.run(ctx, name, args).map_or_else(ToolResult::error, |value| ToolResult::text(value.to_string())))
    }
}

fn main() -> std::io::Result<()> {
    av_plugin_sdk::run(Search::default())
}
