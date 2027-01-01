import { codes, PluginError, run } from "./av-plugin-sdk.ts";
import { DifyError } from "./dify.ts";
import { catalog, INSTRUCTIONS, Tools, UI_URI } from "./tools.ts";
import { Watch } from "./watch.ts";

let tools: Tools;

void run({
  initialize(_, init) {
    tools = new Tools(new Watch(init.data_dir));
    return { name: "Dify" };
  },
  panel(_, request, screen) {
    if (!screen || request.id !== "dify") throw PluginError.invalidParams("Ação desconhecida.");
    return { text: "", blocks: [{ type: "mcp_app", uri: UI_URI, title: "Dify", full_bleed: true }] };
  },
  readResource(_, uri) {
    if (uri !== UI_URI) throw PluginError.invalidParams(`Recurso desconhecido: ${uri}`);
    return { contents: [{ uri: UI_URI, mimeType: "text/html;profile=mcp-app", file: "ui/dify.html" }] };
  },
  tools: () => ({ tools: catalog(), instructions: INSTRUCTIONS }),
  callTool: (ctx, name, args, context) => tools.invoke(ctx, name, args, context),
  async extension(ctx, method) {
    if (method !== "account/test") return undefined;
    tools.dify.clear();
    const status = await tools.dify.status(ctx, ctx.config);
    if (!status.ready) throw new PluginError(String(status.message), codes.NOT_CONFIGURED);
    return { account: null, note: `Dify ${status.version} em ${status.url}` };
  },
  async notify(ctx, method) {
    if (method !== "schedule") return;
    try { await tools.watch.tick(ctx, tools.dify); }
    // Um erro faria o daemon repetir a cada 5 s; a próxima volta da agenda já tenta de novo.
    catch (error) { ctx.warn(`vigia do Dify: ${error instanceof DifyError || error instanceof PluginError ? error.message : String(error)}`); }
  },
  configChanged: () => tools.dify.clear(),
});
