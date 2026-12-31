// O Git como o app o roda: o programa do pacote, com o teste no lugar do daemon. As trilhas do grafo têm os testes delas em `src/layout.rs`.
import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { Script } from "node:vm";
import { folder, start as run, temp, type Answer } from "../../search/tests/programa.ts";

const FOLDER = folder("git");
const PROJECT = "0198f0a4-7b7e-7d0e-9d5b-0123456789ab";
const start = (answer?: Answer, config = {}, dir?: string) => run("git", answer, config, dir);
const ok = (body: unknown) => ({ status: 200, body });
const commit = (id: string, ...parents: string[]) => ({ id, parents, summary: id, author: "Ana", time: "2026-01-01T00:00:00Z" });

test("nenhuma ferramenta entra no contexto dos agents, e a tela é a do pacote", async () => {
  const { request, stop } = await start();
  const { tools } = (await request("tools/list", {})).result;
  assert.deepEqual(tools.map((tool: any) => tool.name), ["state", "save_view", "status", "graph", "commit"]);
  for (const tool of tools) assert.deepEqual(tool._meta.ui.visibility, ["app"], tool.name);
  const [block] = (await request("ui/render", { id: "graph" })).result.blocks;
  const [page] = (await request("resources/read", { uri: block.uri })).result.contents;
  assert.ok(existsSync(new URL(page.file, FOLDER)));
  assert.ok((await request("ui/render", { id: "outra" })).error);
  await stop();
});

test("o grafo leva as trilhas de cada commit, e sem mudança nas branches não é relido", async () => {
  const history = { tips: "t2", head: "m", branch: "main", upstream: null, base: null, more: true, commits: [commit("m", "b", "x"), commit("x", "b"), { ...commit("b"), refs: [{ name: "v1", kind: "tag" }] }] };
  const { invoke, calls } = await start((_, query) => ok(query.known === "t2" ? { ...history, commits: null } : history));
  const args = { project: PROJECT, all: true, limit: 100 };
  const got = await invoke("graph", args);
  assert.deepEqual([got.tips, got.more, got.head, got.branch], ["t2", true, "m", "main"]);
  assert.deepEqual(got.commits[0], { id: "m", summary: "m", author: "Ana", time: "2026-01-01T00:00:00Z", column: 0, color: 0, kind: "head", lines: [[0, 0, "bottom", 0], [0, 1, "bottom", 3]], below: [0, 3] });
  assert.deepEqual(got.commits[2].refs, [{ name: "v1", kind: "tag" }]);
  assert.deepEqual(await invoke("graph", { ...args, all: false, known: "t2" }), { git: true, same: true });
  assert.deepEqual(calls.map(({ path, query }) => [path, query]), [
    [`/api/projects/${PROJECT}/history`, { all: true, limit: 100 }], [`/api/projects/${PROJECT}/history`, { all: false, limit: 100, known: "t2" }],
  ]);
  // No limite de commits não há mais o que carregar.
  assert.equal((await invoke("graph", { ...args, limit: 9999 })).more, false);
  assert.equal(calls.at(-1)!.query.limit, 2000);
});

test("fora do git avisa, e um id que não é hash nem sai do plugin", async () => {
  const { invoke, calls } = await start(() => ok(null));
  assert.deepEqual(await invoke("graph", { project: PROJECT, all: false, limit: 10 }), { git: false });
  calls.length = 0;
  assert.match((await invoke("commit", { project: PROJECT, id: "../../health" })).error, /inválido/);
  assert.match((await invoke("graph", { project: "../tokens", all: false, limit: 10 })).error, /inválido/);
  for (const projects of [[PROJECT, "../x"], [], undefined]) assert.match((await invoke("status", { projects })).error, /inválido/);
  assert.match((await invoke("apagar")).error, /desconhecida/);
  assert.deepEqual(calls, []);
});

test("o estado de vários repositórios vem junto, sem passar do limite de pedidos, e um que falha leva o próprio erro", async () => {
  const ids = Array.from({ length: 12 }, (_, i) => PROJECT.slice(0, -2) + String(10 + i));
  let now = 0, most = 0;
  const { invoke } = await start(async (path) => {
    most = Math.max(most, ++now);
    await new Promise((done) => setTimeout(done, 5));
    now--;
    if (path.includes(ids[1]!)) return { status: 500, body: { error: "quebrou" } };
    if (path.includes(ids[2]!)) return ok(path.endsWith("/git") ? null : { git: false, files: [], truncated: false });
    return ok(path.endsWith("/git") ? { branch: "main", upstream: "origin/main", ahead: 2, behind: 1 } : { git: true, files: [{ path: "a", status: "added" }], truncated: false });
  });
  // Duas chamadas juntas dividem o mesmo limite.
  const [{ repos }] = await Promise.all([invoke("status", { projects: ids }), invoke("status", { projects: ids })]);
  assert.deepEqual(repos.map((repo: any) => repo.project), ids);
  assert.deepEqual(repos[0], { project: ids[0], git: true, files: [{ path: "a", status: "added" }], truncated: false, branch: "main", upstream: "origin/main", ahead: 2, behind: 1 });
  assert.deepEqual([repos[1].error, repos[2].git], ["quebrou", false]);
  assert.ok(most > 1 && most <= 8, `${most} ao mesmo tempo`);
});

test("uma lista enorme é cortada no que cabe e não esconde os outros repositórios", async () => {
  const other = PROJECT.slice(0, -2) + "ff";
  const files = (count: number) => Array.from({ length: count }, (_, i) => ({ path: `src/uma/pasta/qualquer/arquivo-${i}.ts`, status: "modified" }));
  const { invoke } = await start((path) => ok(path.endsWith("/git") ? null : path.includes("/commits/") ? { message: "m", files: files(30_000), truncated: false }
    : { git: true, truncated: false, files: files(path.includes(other) ? 900 : 30_000) }));
  // O tamanho de cada linha é conferido em `programa.ts`.
  const { repos } = await invoke("status", { projects: [PROJECT, other] });
  assert.deepEqual([repos[0].project, repos[0].truncated, repos[1].truncated, repos[1].files.length], [PROJECT, true, false, 900]);
  assert.ok(repos[0].files.length > 5_000);
  const detail = await invoke("commit", { project: PROJECT, id: "a".repeat(40) });
  assert.deepEqual([detail.truncated, detail.files.length > 5_000], [true, true]);
});

test("as preferências voltam ao reabrir, também as da versão em Node", async () => {
  const dir = temp(), space = `ws:${PROJECT}`;
  const denied: Answer = () => ({ status: 403, body: {} });
  // O que a 0.1 gravava.
  writeFileSync(join(dir, "view.json"), JSON.stringify({ fixed: space, all: true, closed: ["graph"], split: 0.4, graphs: { [space]: PROJECT } }));
  const first = await start(denied, { refresh_secs: "0" }, dir);
  assert.deepEqual(await first.invoke("state"), { projects: [], workspaces: [], refresh: 0, view: { fixed: space, all: true, closed: ["graph"], split: 0.4, graphs: { [space]: PROJECT } } });
  await first.invoke("save_view", { fixed: null, all: false, closed: ["changes", "outra", PROJECT], split: 7, graphs: { [space]: PROJECT, x: "y" } });
  assert.match((await first.invoke("save_view", { fixed: "../x" })).error, /inválido/);
  await first.stop();
  const state = await (await start(denied, { refresh_secs: "15" }, dir)).invoke("state");
  assert.deepEqual([state.refresh, state.view], [15, { fixed: null, all: false, closed: ["changes", PROJECT], split: null, graphs: { [space]: PROJECT } }]);
  assert.equal((await (await start(denied)).invoke("state")).refresh, 5);
});

test("a tela compila e tem os mesmos textos nas duas línguas", () => {
  const html = readFileSync(new URL("ui/git.html", FOLDER), "utf8");
  const script = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
  new Script(script);
  const keys = (name: string) => {
    const block = new RegExp(`const ${name} = (\\{[\\s\\S]*?\\n  \\});`).exec(script)![1]!;
    return Object.keys(new Script(`(${block})`).runInNewContext()).sort();
  };
  assert.deepEqual(keys("PT"), keys("EN"));
  for (const [, key] of script.matchAll(/\bT\.(\w+)/g)) assert.ok(keys("PT").includes(key!), key);
});
