// O Pesquisar como o app o roda: o programa do pacote, com o teste no lugar do daemon.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { afterEach, test } from "node:test";
import { fileURLToPath } from "node:url";
import { Script } from "node:vm";

const FOLDER = new URL("../../../../packages/search-plugin/plugin/", import.meta.url);
const PROGRAM = fileURLToPath(new URL(process.platform === "win32" ? "bin/search.exe" : "bin/search", FOLDER));
const PROJECT = "0198f0a4-7b7e-7d0e-9d5b-0123456789ab";
const temp = () => mkdtempSync(join(tmpdir(), "search-"));
type Answer = (path: string) => { status: number; body: unknown };

const open: { kill(): void }[] = [];
afterEach(() => { for (const child of open.splice(0)) child.kill(); });

async function start(answer: Answer = () => ({ status: 200, body: [] }), config = {}, dir = temp()) {
  const child = spawn(PROGRAM, { cwd: dir, stdio: ["pipe", "pipe", "inherit"] });
  open.push(child);
  const calls: { method: string; path: string; body?: any }[] = [];
  const waiting = new Map<number, (message: any) => void>();
  const send = (message: object) => child.stdin.write(JSON.stringify({ jsonrpc: "2.0", ...message }) + "\n");
  createInterface({ input: child.stdout }).on("line", (line) => {
    const message = JSON.parse(line);
    if (message.method === "api") {
      const { method, path, body } = message.params;
      calls.push({ method, path, body });
      send({ id: message.id, result: answer(path) });
    } else waiting.get(message.id)?.(message);
  });
  let id = 0;
  const request = (method: string, params: object) => new Promise<any>((resolve) => { waiting.set(++id, resolve); send({ id, method, params }); });
  await request("initialize", { api: 1, plugin: { id: "search", version: "0.0.0" }, config, data_dir: dir, daemon: { version: "0.0.0" } });
  const invoke = async (name: string, args = {}) => {
    const { result } = await request("tools/call", { name, arguments: args, context: {} });
    const text = result.content[0].text;
    return result.isError ? { error: text } : JSON.parse(text);
  };
  const stop = async () => {
    const closed = new Promise((resolve) => child.on("exit", resolve));
    await request("shutdown", {});
    child.stdin.end();
    assert.equal(await closed, 0);
  };
  return { calls, request, invoke, send, stop };
}

test("nenhuma ferramenta entra no contexto dos agents, e a tela é a do pacote", async () => {
  const { request, stop } = await start();
  const { tools } = (await request("tools/list", {})).result;
  assert.deepEqual(tools.map((tool: any) => tool.name), ["state", "save_view", "search", "replace"]);
  for (const tool of tools) assert.deepEqual(tool._meta.ui.visibility, ["app"], tool.name);
  const [block] = (await request("ui/render", { id: "search" })).result.blocks;
  const [page] = (await request("resources/read", { uri: block.uri })).result.contents;
  assert.ok(existsSync(new URL(page.file, FOLDER)));
  assert.ok((await request("ui/render", { id: "outra" })).error);
  assert.ok((await request("resources/read", { uri: "ui://outra" })).error);
  await stop();
});

test("a pesquisa leva as opções e soma o que a configuração exclui", async () => {
  const { invoke, calls, send } = await start(() => ({ status: 200, body: { files: [] } }), { exclude: "*.lock" });
  const query = { project: PROJECT, text: "a", match_case: true, include: "src", exclude: "docs" };
  assert.deepEqual(await invoke("search", query), { files: [] });
  const search = { text: "a", regex: false, match_case: true, whole_word: false, include: "src", exclude: "docs,*.lock" };
  assert.deepEqual(calls[0], { method: "POST", path: `/api/projects/${PROJECT}/search`, body: { search } });
  const files = [{ path: "a.ts", revision: "r", matches: [0] }];
  const replacement = { text: "b", preserve_case: true };
  await invoke("replace", { ...query, replacement: "b", preserve_case: true, files });
  assert.deepEqual(calls[1], { method: "POST", path: `/api/projects/${PROJECT}/replace`, body: { search, replacement, files } });
  // A prévia da troca vai na pesquisa, e a configuração nova vale na hora.
  send({ method: "config_changed", params: { config: {} } });
  await invoke("search", { ...query, replacement: "b", preserve_case: true });
  assert.deepEqual(calls[2]!.body, { search: { ...search, exclude: "docs" }, replacement });
});

test("recusa um projeto que não é um id e repassa o erro do daemon", async () => {
  const { invoke, calls } = await start((path) => (path.endsWith("search") ? { status: 400, body: { error: "expressão regular inválida" } } : { status: 502, body: null }));
  for (const project of ["../tokens", "", undefined]) assert.ok((await invoke("search", { project, text: "a" })).error);
  assert.equal(calls.length, 0);
  assert.equal((await invoke("search", { project: PROJECT, text: "(" })).error, "expressão regular inválida");
  assert.match((await invoke("replace", { project: PROJECT, text: "a", replacement: "b", files: [] })).error, /502/);
  assert.match((await invoke("apagar")).error, /desconhecida/);
});

test("as preferências voltam ao reabrir, também as da versão em Node, e um arquivo ilegível é guardado", async () => {
  const dir = temp();
  const denied: Answer = () => ({ status: 403, body: null });
  // O que a 0.1 gravava.
  writeFileSync(join(dir, "view.json"), JSON.stringify({ fixed: "all", match_case: true, whole_word: false, regex: false, preserve_case: false, tree: false, include: "", exclude: "*.md" }));
  const first = await start(denied, {}, dir);
  assert.partialDeepStrictEqual((await first.invoke("state")).view, { fixed: "all", match_case: true, exclude: "*.md" });
  await first.invoke("save_view", { fixed: PROJECT, tree: true, include: "src", exclude: "" });
  await first.stop();
  const state = await (await start(denied, { while_typing: false }, dir)).invoke("state");
  assert.deepEqual([state.view.fixed, state.view.tree, state.view.match_case, state.view.include, state.projects, state.while_typing], [PROJECT, true, false, "src", [], false]);
  writeFileSync(join(dir, "view.json"), "{quebrado");
  assert.equal((await (await start(denied, {}, dir)).invoke("state")).view.fixed, null);
  assert.equal(readFileSync(join(dir, "view.json.ilegivel"), "utf8"), "{quebrado");
});

test("a tela pode ficar num projeto, num espaço de trabalho ou em todos", async () => {
  const space = { id: PROJECT, name: "Loja", projects: [PROJECT], created_at: "x" };
  const { invoke } = await start((path) => ({ status: 200, body: path === "/api/workspaces" ? [space] : [{ id: PROJECT, name: "a", path: "/a", x: 1 }] }));
  for (const fixed of [`ws:${PROJECT}`, "all", PROJECT, null]) {
    await invoke("save_view", { fixed });
    assert.equal((await invoke("state")).view.fixed, fixed);
  }
  const state = await invoke("state");
  assert.deepEqual(state.projects, [{ id: PROJECT, name: "a", path: "/a" }]);
  assert.deepEqual(state.workspaces, [{ id: PROJECT, name: "Loja", projects: [PROJECT] }]);
  assert.equal(state.while_typing, true);
  for (const fixed of ["ws:../x", "tudo"]) assert.match((await invoke("save_view", { fixed })).error, /inválido/);
});

test("a tela compila e tem os mesmos textos nas duas línguas", () => {
  const html = readFileSync(new URL("ui/search.html", FOLDER), "utf8");
  const script = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
  new Script(script);
  const keys = (name: string) => {
    const block = new RegExp(`const ${name} = (\\{[\\s\\S]*?\\n  \\});`).exec(script)![1]!;
    return Object.keys(new Script(`(${block})`).runInNewContext()).sort();
  };
  assert.deepEqual(keys("PT"), keys("EN"));
  for (const [, key] of script.matchAll(/\bT\.(\w+)/g)) assert.ok(keys("PT").includes(key!), key);
});
