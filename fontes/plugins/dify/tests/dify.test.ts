import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { codes, PluginError, type Context } from "../../../../packages/dify-plugin/plugin/av-plugin-sdk.ts";
import { baseOf, Dify } from "../../../../packages/dify-plugin/plugin/dify.ts";
import { catalog, templates, Tools } from "../../../../packages/dify-plugin/plugin/tools.ts";
import { Watch, watchedApps } from "../../../../packages/dify-plugin/plugin/watch.ts";

const WS = "11111111-1111-1111-1111-111111111111";
const FLOW = "22222222-2222-2222-2222-222222222222";
const CHAT = "33333333-3333-3333-3333-333333333333";
const DRAFT = "44444444-4444-4444-4444-444444444444";
const JOB = "55555555-5555-5555-5555-555555555555";
const RUN = "66666666-6666-6666-6666-666666666666";
const APPS = [
  { id: FLOW, name: "Resumo", mode: "workflow", workspace_id: WS },
  { id: CHAT, name: "Atendente", mode: "advanced-chat", workspace_id: WS },
  { id: DRAFT, name: "Rascunho", mode: "workflow", workspace_id: WS },
  { id: "77777777-7777-7777-7777-777777777777", name: "Bate-papo", mode: "chat", workspace_id: WS },
];
const job = (status: string, extra = {}) => ({ hints: [], id: JOB, status, run_id: RUN, message_id: null, conversation_id: null, answer: null, outputs: {}, error: null, note: null, ...extra });

/** Como no Dify 1.21: as entradas ficam dentro de `inputs`, e um app sem publicar vem sem nenhuma. */
const schemaOf = (app: { id: string; mode: string }) => {
  if (app.id === DRAFT) return { type: "object", properties: {}, required: [] };
  const inputs = app.id === FLOW ? { type: "object", properties: { texto: { type: "string", maxLength: 100 } }, required: ["texto"] } : { type: "object", properties: {}, required: [] };
  return app.mode === "workflow" ? { type: "object", properties: { inputs }, required: ["inputs"] } : { type: "object", properties: { query: { type: "string" }, inputs }, required: ["query", "inputs"] };
};

type Answer = { status?: number; body?: unknown; text?: string };
type Handler = (url: URL, body: any) => Answer | undefined;

/** Um Dify falso atrás de um `http/request` falso. `extra` responde antes; o que ninguém responde é 404, como no Dify. */
function setup(extra: Handler = () => undefined, config: Record<string, unknown> = {}) {
  const calls: { method: string; path: string; query: Record<string, string>; body: any; headers: any }[] = [];
  const fired: any[] = [], warned: string[] = [];
  const page = (data: unknown[]) => ({ page: 1, limit: 20, total: data.length, has_more: false, data });
  const usual: Handler = (url) => {
    const path = url.pathname.replace("/openapi/v1", "");
    const app = APPS.find((a) => path.startsWith(`/apps/${a.id}`));
    if (path === "/_version") return { body: { version: "1.21.0", edition: "COMMUNITY" } };
    if (path === "/workspaces") return { body: page([{ id: WS, name: "Fulano's Workspace", role: "owner" }]) };
    if (path === "/apps") return { body: page(APPS.filter((a) => a.name.toLowerCase().includes((url.searchParams.get("name") ?? "").toLowerCase()))) };
    if (app && path.endsWith("/versions")) return { body: { page: 1, limit: 1, has_more: false, data: app.id === DRAFT ? [] : [{ id: "v1", current: true }] } };
    if (app && path === `/apps/${app.id}`) return { body: { info: app, input_schema: schemaOf(app) } };
    return undefined;
  };
  const http = async (method: string, address: string, options: any = {}) => {
    const url = new URL(address);
    calls.push({ method, path: url.pathname.replace("/openapi/v1", ""), query: Object.fromEntries(url.searchParams), body: options.json, headers: options.headers });
    const answer = extra(url, options.json) ?? usual(url, options.json) ?? { status: 404, body: { code: "not_found", message: "app not found", status: 404 } };
    return { status: answer.status ?? 200, text: answer.text ?? JSON.stringify(answer.body) };
  };
  const ctx = { config: { url: "http://localhost", ...config }, http, fire: async (event: any) => { fired.push(event); return 1; }, warn: (text: string) => warned.push(text) } as unknown as Context;
  const dir = mkdtempSync(join(tmpdir(), "dify-"));
  const tools = new Tools(new Watch(dir));
  const call = async (name: string, args = {}) => {
    const result = await tools.invoke(ctx, name, args);
    const text = result.content[0]!.text as string;
    return result.isError ? { error: text } : JSON.parse(text);
  };
  return { ctx, tools, call, calls, fired, warned, dir };
}
/** O MCP do Dify: `structuredContent` com o job, ou o erro como texto. */
const mcp = (value: unknown, isError = false) => ({ body: { jsonrpc: "2.0", id: 1, result: { content: [{ type: "text", text: JSON.stringify(value) }], isError, ...(!isError && { structuredContent: value }) } } });
const starts = (value: unknown, isError = false): Handler => (url) => url.pathname.endsWith("/mcp") ? mcp(value, isError) : undefined;

test("o endereço aceita o que se copia da barra do navegador e recusa o que não é http", () => {
  assert.equal(baseOf({}), "http://localhost");
  assert.equal(baseOf({ url: " http://localhost:80/apps " }), "http://localhost");
  assert.equal(baseOf({ url: "http://localhost:8088/openapi/v1" }), "http://localhost:8088");
  assert.throws(() => baseOf({ url: "localhost" }), /não é um endereço|começa por/);
  assert.throws(() => baseOf({ url: "file:///etc/passwd" }), /começa por/);
});

test("só o `run` muda algo, e o que é da tela não chega aos agents", () => {
  assert.deepEqual(catalog().filter((t) => !t.annotations?.readOnlyHint).map((t) => t.name), ["run"]);
  assert.deepEqual(catalog().filter((t) => t._meta).map((t) => t.name), ["workflow_templates"]);
});

test("a conexão pronta não diz o nome do workspace, que costuma ser o da pessoa", async () => {
  const { call } = setup();
  const status = await call("status");
  assert.deepEqual(status, { ready: true, url: "http://localhost", version: "1.21.0", edition: "COMMUNITY", workspace_id: WS, role: "owner" });
});

test("cada falha de conexão aponta o passo que falta", async () => {
  const throwing = (error: Error): Handler => () => { throw error; };
  const problem = async (handler: Handler, config = {}) => (await setup(handler, config).call("status")).problem;
  assert.equal(await problem(throwing(new PluginError("http://localhost:80 não está liberado em Acessos e extensões", codes.REFUSED))), "not_allowed");
  assert.equal(await problem(throwing(new PluginError("credencial de localhost indisponível", codes.REFUSED))), "credential");
  assert.equal(await problem(throwing(new PluginError("não deu para falar com localhost", 1))), "offline");
  assert.equal(await problem((url) => url.pathname.endsWith("/workspaces") ? { status: 401, body: { code: "unauthorized" } } : undefined), "token");
  assert.equal(await problem(() => ({ status: 502, text: "<html>" })), "offline");
  assert.equal(await problem(() => ({ status: 200, text: "<html>outro site</html>" })), "not_dify");
  assert.equal(await problem(() => undefined, { workspace: "Outro" }), "workspace");
  assert.equal(await problem(() => undefined, { url: "ftp://x" }), "address");
});

test("um app sai pelo nome exato, sem diferenciar maiúsculas; nome repetido ou parecido não escolhe sozinho", async () => {
  const { call } = setup();
  const app = await call("apps", { app: "resumo" });
  assert.equal(app.id, FLOW);
  assert.equal(app.published, true);
  assert.deepEqual(app.input_schema, { type: "object", properties: { texto: { type: "string", maxLength: 100 } }, required: ["texto"] });
  assert.equal(app.url, `http://localhost/app/${FLOW}/workflow`);
  assert.match((await call("apps", { app: "Resu" })).error, /Nenhum app.*Parecidos: `Resumo`/);
  const twins = setup((url) => url.pathname.endsWith("/apps") ? { body: { page: 1, limit: 100, total: 2, has_more: false, data: [APPS[0], { ...APPS[2], name: "Resumo" }] } } : undefined);
  assert.match((await twins.call("run", { app: "Resumo" })).error, /Há 2 apps/);
});

test("rodar manda as entradas, espera o job e devolve as saídas", async () => {
  let waits = 0;
  const { call, calls } = setup((url) => {
    if (url.pathname.endsWith("/mcp")) return mcp(job("running"));
    if (url.pathname.endsWith(`/jobs/${JOB}:wait`)) return { body: ++waits < 3 ? job("running") : job("succeeded", { outputs: { resumo: "curto" } }) };
  });
  const out = await call("run", { app: "Resumo", inputs: { texto: "longo" } });
  assert.partialDeepStrictEqual(out, { status: "succeeded", done: true, job_id: JOB, run_id: RUN, outputs: { resumo: "curto" } });
  assert.equal(waits, 3);
  const { params } = calls.find((c) => c.path === "/mcp")!.body;
  assert.partialDeepStrictEqual(params, { name: "dify_write", arguments: { op: "run.console_app.workflow", input: { app_id: FLOW, inputs: { texto: "longo" }, wait_seconds: 0 } } });
  assert.match(params.arguments.input.idempotency_key, /^[0-9a-f-]{36}$/);
});

test("as entradas podem vir como texto JSON, que é como chegam de um passo de workflow", async () => {
  const { call, calls } = setup(starts(job("succeeded")));
  await call("run", { app: FLOW, inputs: '{"texto": "oi"}' });
  assert.deepEqual(calls.find((c) => c.path === "/mcp")!.body.params.arguments.input.inputs, { texto: "oi" });
  assert.match((await call("run", { app: FLOW, inputs: "oi" })).error, /JSON válido/);
  assert.match((await call("run", { app: FLOW, inputs: "[1]" })).error, /objeto/);
});

test("o que não dá para rodar é dito antes de começar", async () => {
  const { call, calls } = setup(starts(job("succeeded")));
  assert.match((await call("run", { app: "Resumo" })).error, /Falta em `inputs`: texto/);
  assert.match((await call("run", { app: "Rascunho" })).error, /não foi publicado/);
  assert.match((await call("run", { app: "Bate-papo" })).error, /só deixa rodar/);
  assert.match((await call("run", { app: "Atendente" })).error, /`query`/);
  assert.equal(calls.filter((c) => c.path === "/mcp").length, 0);
});

test("um chatflow leva a mensagem e a conversa", async () => {
  const { call, calls } = setup(starts(job("succeeded", { answer: "oi!", conversation_id: "c1" })));
  assert.partialDeepStrictEqual(await call("run", { app: "Atendente", query: "oi", conversation_id: "c1" }), { answer: "oi!", conversation_id: "c1" });
  assert.partialDeepStrictEqual(calls.find((c) => c.path === "/mcp")!.body.params.arguments, { op: "run.console_app.advanced_chat", input: { query: "oi", conversation_id: "c1" } });
});

test("se a rede cai ao começar, a nova tentativa usa a mesma chave", async () => {
  const keys: string[] = [];
  const { call } = setup((url, body) => {
    if (!url.pathname.endsWith("/mcp")) return undefined;
    keys.push(body.params.arguments.input.idempotency_key);
    if (keys.length === 1) throw new PluginError("a resposta de localhost foi interrompida", 1);
    return mcp(job("succeeded"));
  });
  assert.equal((await call("run", { app: FLOW, inputs: { texto: "x" } })).status, "succeeded");
  assert.equal(keys.length, 2);
  assert.equal(keys[0], keys[1]);
});

test("a resposta cortada do MCP ainda traz o id, e o resultado inteiro vem do job", async () => {
  const { call } = setup((url) => {
    if (url.pathname.endsWith("/mcp")) return { body: { result: { content: [{ type: "text", text: `{"hints":[],"id":"${JOB}","status":"succeeded","outputs":{"t":"aaa… [cortado]` }] } } };
    if (url.pathname.includes("/jobs/")) return { body: job("succeeded", { outputs: { t: "inteiro" } }) };
  });
  assert.equal((await call("run", { app: FLOW, inputs: { texto: "x" }, key: "k" })).outputs.t, "inteiro");
});

test("no fim do prazo volta em andamento, sem erro; falha e recusa são erro", async () => {
  const running = setup((url) => url.pathname.endsWith("/mcp") ? mcp(job("running")) : url.pathname.includes("/jobs/") ? { body: job("running") } : undefined);
  assert.partialDeepStrictEqual(await running.call("run", { app: FLOW, inputs: { texto: "x" }, wait_seconds: 0 }), { status: "running", done: false, job_id: JOB });
  assert.partialDeepStrictEqual(await running.call("wait", { app: FLOW, job_id: JOB, wait_seconds: 0 }), { status: "running" });
  const failed = setup(starts(job("failed", { error: "error: timeout\n" })));
  assert.match((await failed.call("run", { app: FLOW, inputs: { texto: "x" } })).error, new RegExp(`error: timeout.*run_id ${RUN}`));
  const refused = setup(starts({ code: "bad_request", message: "invalid run input", status: 400 }, true));
  assert.match((await refused.call("run", { app: FLOW, inputs: { texto: "x" } })).error, /não começou a execução: invalid run input/);
});

test("a pausa diz o que falta e não entrega o token do formulário", async () => {
  const hints = [{ summary: "Aprovar", op: "submit.run.form", input: { form_token: "segredo" }, form: [{ output_variable_name: "resposta" }] }, { summary: "Wait", op: "wait.job", input: {} }];
  const { call } = setup(starts(job("paused", { hints })));
  const out = await call("run", { app: FLOW, inputs: { texto: "x" } });
  assert.deepEqual(out.waiting_for, { choices: ["Aprovar"], fields: ["resposta"] });
  assert.ok(!JSON.stringify(out).includes("segredo"));
});

test("uma saída grande demais é erro, e não uma resposta que o daemon recusa", async () => {
  const { call } = setup(starts(job("succeeded", { outputs: { t: "x".repeat(500 * 1024) } })));
  assert.match((await call("run", { app: FLOW, inputs: { texto: "x" } })).error, /480 KB/);
});

test("a execução mostra os nós que falharam, sem quem rodou", async () => {
  const person = { name: "Fulano", email: "fulano@exemplo.com" };
  const { call, calls } = setup((url) => {
    if (url.pathname.endsWith("/runs")) return { body: { limit: 1, has_more: false, data: [{ id: RUN, status: "failed", created_by_account: person }] } };
    if (url.pathname.endsWith("/nodes")) return { body: { data: [{ node_id: "a", status: "succeeded" }, { node_id: "b", title: "HTTP", status: "failed", error: "404", inputs: "y".repeat(9000), created_by_account: person }] } };
    if (url.pathname.endsWith(RUN)) return { body: { id: RUN, status: "failed", graph: { nodes: [] }, inputs: {}, outputs: {}, error: "404", created_by_account: person } };
  });
  const out = await call("runs", { app: FLOW, run_id: "latest", status: "failed" });
  assert.deepEqual(out.failed_nodes.map((n: any) => n.id), ["b"]);
  assert.ok(out.failed_nodes[0].inputs.length < 4100);
  assert.ok(!JSON.stringify(out).match(/Fulano|exemplo\.com|graph/));
  assert.partialDeepStrictEqual(calls.find((c) => c.path.endsWith("/runs"))!.query, { status: "failed", triggered_from: "app-run", limit: "1" });
});

test("os recursos vêm só com o que serve para montar um fluxo", async () => {
  const { call } = setup((url) => {
    if (url.pathname.endsWith("/tools")) return { body: { page: 1, limit: 20, total: 1, has_more: false, data: [{ provider: "audio", provider_type: "builtin", name: "asr", configured: true, parameters: [{ name: "f", type: "file", required: true, options: [] }], node_data: { grande: true } }] } };
    if (url.pathname.endsWith("/models")) return { body: { page: 1, limit: 20, total: 0, has_more: false, data: [] } };
    if (url.pathname.endsWith("/node-types")) return { body: { data: [{ type: "agent", version: "2" }, { type: "llm", version: "1" }] } };
  });
  assert.deepEqual((await call("resources", { kind: "tools" })).items, [{ provider: "audio", provider_type: "builtin", name: "asr", usable: true, parameters: [{ name: "f", type: "file", required: true }] }]);
  assert.match((await call("resources", { kind: "models" })).note, /Provedor de modelos/);
  assert.deepEqual((await call("resources", { kind: "node_types", query: "LLM" })).items, [{ type: "llm", version: "1" }]);
  assert.match((await call("resources", { kind: "constructor" })).error, /`kind` é/);
});

test("a vigia avisa uma vez do que acabou depois de ligada, e não do que o plugin começou", async () => {
  const run = (id: string, status: string, finished_at?: number) => ({ id, status, finished_at });
  let list: any[] = [run("velha", "succeeded", 50)];
  const { ctx, tools, fired, dir } = setup((url) => {
    if (url.pathname.endsWith("/runs")) return { body: { limit: 50, has_more: false, data: list } };
    const found = list.find((r) => url.pathname.endsWith(`/runs/${r.id}`));
    if (found) return { body: { ...found, outputs: { ok: 1 }, created_by_account: { email: "x@y.z" } } };
  }, { watch: "Resumo" });
  const tick = (now: number) => tools.watch.tick(ctx, tools.dify, now);
  assert.equal(await tick(100), 0);
  tools.watch.own("minha");
  list = [run("rodando", "running"), run("minha", "succeeded", 130), run("ruim", "failed", 120), run("boa", "succeeded", 110), run("velha", "succeeded", 50)];
  assert.equal(await tick(160), 2);
  assert.deepEqual(fired.map((f) => [f.trigger, f.key]), [["run_succeeded", "boa"], ["run_failed", "ruim"]]);
  assert.ok(!JSON.stringify(fired).includes("x@y.z"));
  assert.equal(await tick(220), 0);
  // Depois de reiniciar, o que já foi avisado continua avisado.
  assert.equal(await new Watch(dir).tick(ctx, new Dify(), 280), 0);
});

test("a vigia atravessa o Dify desligado e segue com os outros apps", async () => {
  const { ctx, tools, warned, calls } = setup((url) => url.pathname.endsWith("/runs") ? { body: { data: [], has_more: false } } : undefined, { watch: "Sumiu, Resumo,, Resumo" });
  assert.deepEqual(watchedApps(ctx.config.watch), ["Sumiu", "Resumo"]);
  await tools.watch.tick(ctx, tools.dify, 100);
  await tools.watch.tick(ctx, tools.dify, 160);
  assert.match(warned[0]!, /Sumiu: Nenhum app/);
  assert.ok(calls.some((c) => c.path === `/apps/${FLOW}/runs`));
});

test("os workflows prontos têm nome, título e só ferramentas que existem", () => {
  const names = catalog().map((t) => `dify__${t.name}`);
  const all = templates();
  assert.deepEqual(all.map((t) => t.name), ["av-dify-av", "av-para-dify", "dify-diagnosticar-falha", "dify-para-av"]);
  for (const { title, description, source } of all) {
    assert.ok(title && description);
    // Citar a saída de um passo pulado derruba a execução.
    assert.ok(!/^ {4}when:/m.test(source));
    for (const [, tool] of source.matchAll(/tool: (\S+)/g)) assert.ok(names.includes(tool!), tool);
  }
});
