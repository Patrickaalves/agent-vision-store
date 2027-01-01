// A tela do plugin, com o app simulado e o kit de verdade.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { afterEach, test } from "node:test";
// @ts-expect-error O pacote não traz os tipos, e só os testes de tela o usam.
import { JSDOM } from "jsdom";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const KIT = read("../../telas/kit.js").replaceAll("</script", "<\\/script");
const HTML = read("../../../../packages/dify-plugin/plugin/ui/dify.html").replace(/(<meta name="agent-vision-ui"[\s\S]*?<body>)/, (head) => `${head}<script>${KIT}</script>`);
let dom: any;
afterEach(() => { dom?.window.close(); dom = undefined; });

const APP = { id: "a1", name: "Resumo <b>x</b>", mode: "workflow", url: "http://localhost/app/a1/workflow" };
const TOOLS: Record<string, (args: any) => unknown> = {
  status: () => ({ ready: true, version: "1.21.0", url: "http://localhost" }),
  apps: ({ app }) => app ? { ...APP, runnable: true, published: true, input_schema: { properties: { texto: { type: "string" } }, required: ["texto"] } } : { page: 1, total: 1, has_more: false, apps: [APP] },
  workflow_templates: () => ({ templates: [{ name: "x", title: '"AV → Dify"', description: '"Roda"', source: "version: 3\n" }] }),
};

async function open(tools = {}, locale = "pt-BR") {
  const all = { ...TOOLS, ...tools } as typeof TOOLS;
  const context = { locale, theme: "dark" };
  const copied: string[] = [];
  let window: any;
  const send = (data: unknown) => window.dispatchEvent(new window.MessageEvent("message", { data, source: window }));
  dom = new JSDOM(HTML, {
    runScripts: "dangerously", pretendToBeVisual: true,
    beforeParse(w: any) {
      window = w;
      w.ResizeObserver = class { observe() {} disconnect() {} };
      w.CSS = { supports: () => false, escape: (text: string) => text.replace(/[^\w-]/g, (c) => `\\${c}`) };
      w.performance.getEntriesByType = () => [];
      w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
      if (w.ElementInternals) for (const name of ["setFormValue", "setValidity"]) w.ElementInternals.prototype[name] ??= () => {};
      w.Element.prototype.checkVisibility = () => true;
      w.Element.prototype.getAnimations = () => [];
      w.Element.prototype.scrollIntoView = () => {};
      w.HTMLElement.prototype.showPopover = w.HTMLElement.prototype.hidePopover = () => {};
      w.document.execCommand = () => { copied.push(w.document.querySelector("body > textarea").value); return true; };
      w.postMessage = async (message: any) => {
        if (message.id === undefined || !message.method) return;
        const reply = (result: unknown) => send({ jsonrpc: "2.0", id: message.id, result });
        if (message.method === "ui/initialize") return reply({ hostContext: context });
        if (message.method !== "tools/call") return reply({});
        const { name, arguments: args } = message.params;
        try { reply({ content: [{ type: "text", text: JSON.stringify(await all[name]!(args ?? {})) }] }); }
        catch (error) { reply({ isError: true, content: [{ type: "text", text: (error as Error).message }] }); }
      };
    },
  });
  const $ = (id: string) => window.document.getElementById(id);
  const button = (text: string, inside = "tabs") => [...$(inside).querySelectorAll("button")].find((el: any) => el.textContent === text) as any;
  return { $, button, copied };
}

test("conectada, lista os apps sem interpretar o nome como HTML e copia o passo pronto", async (t) => {
  const { $, button, copied } = await open();
  await t.waitFor(() => assert.match($("state").textContent, /Conectado ao Dify 1\.21\.0/));
  await t.waitFor(() => assert.equal($("apps").querySelector("h3").textContent, APP.name));
  assert.equal($("tabs").value, "apps");
  button("Ver entradas", "apps").click();
  await t.waitFor(() => assert.ok(button("Copiar passo de workflow", "apps")));
  assert.match($("apps").textContent, /texto \(string, obrigatória\)/);
  button("Copiar passo de workflow", "apps").click();
  assert.match(copied[0]!, /tool: dify__run\n {4}inputs:\n {6}app: a1\n {6}inputs: '\{"texto":"\.\.\."\}'/);
});

test("sem conexão, abre no passo a passo com o acesso já montado para o endereço configurado", async (t) => {
  const { $ } = await open({ status: () => ({ ready: false, problem: "offline", message: "Não deu para falar", url: "http://localhost:8088" }) });
  await t.waitFor(() => assert.equal($("tabs").value, "setup"));
  assert.equal($("state").textContent, "Não deu para falar");
  assert.match($("connectSteps").textContent, /"host": "http:\/\/localhost:8088"/);
  assert.match($("installSteps").textContent, /docker compose up -d/);
});

test("copia o YAML de um workflow pronto, e a tela sai em inglês", async (t) => {
  const { $, button, copied } = await open({}, "en-US");
  await t.waitFor(() => assert.ok(button("Copy YAML", "flows")));
  assert.equal($("flows").querySelector("h3").textContent, "AV → Dify");
  button("Copy YAML", "flows").click();
  assert.deepEqual(copied, ["version: 3\n"]);
  assert.equal($("tabSetup").textContent, "Install and set up");
});
