// A ligação com o app: cada pedido de fala vai para o ditado dele (`live.ts`). A chave é o segredo que o `plugin.toml` declara: a pessoa a
// preenche no cartão do plugin, e só este processo a recebe.
import { PluginError, run } from "./av-plugin-sdk.ts";
import { Dictation, type Start } from "./live.ts";

const KEY = process.env.AV_PLUGIN_GEMINI_API_KEY ?? "";
const open = new Map<string, Dictation>();

run({
  async extension(_ctx, method, params) {
    const id = String(params.session);
    const dictation = open.get(id);
    switch (method) {
      case "speech/start": {
        const started = new Dictation(KEY, params as unknown as Start);
        open.set(id, started);
        try {
          await started.ready();
        } catch (error) {
          open.delete(id);
          throw error;
        }
        return {};
      }
      case "speech/audio":
        if (!dictation) throw new PluginError("o ditado não está aberto");
        dictation.audio(Buffer.from(String(params.audio), "base64"));
        return { text: dictation.text };
      case "speech/finish":
        if (!dictation) throw new PluginError("o ditado não está aberto");
        open.delete(id);
        return { text: await dictation.finish() };
      case "speech/cancel":
        open.delete(id);
        dictation?.close();
        return {};
    }
  },
  shutdown() {
    for (const dictation of open.values()) dictation.close();
  },
});
