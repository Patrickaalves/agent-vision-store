// O caminho Dify → agent-vision: a cada volta da agenda, avisa das execuções que acabaram nos apps escolhidos. O bot que a pessoa ligou ao evento
// roda um pedido ou um workflow. A consulta parte daqui porque o Dify, num container, não alcança o daemon.
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Context } from "./av-plugin-sdk.ts";
import { type Dify, DifyError, GRAPH_MODES } from "./dify.ts";

const KEEP = 500;
/** Quantas execuções olhar por app a cada volta. */
const PER_APP = 50;
const MAX_APPS = 10;
const ACTIVE = ["running", "paused", "scheduled"];

interface State {
  /** Desde quando cada app é vigiado, em segundos: o que acabou antes não dispara nada. */
  since: Record<string, number>;
  done: string[];
  /** As que este plugin começou. Avisar delas faria um workflow disparar a si mesmo. */
  own: string[];
}

export const watchedApps = (value: unknown): string[] => [...new Set(String(value ?? "").split(",").map((name) => name.trim()).filter(Boolean))].slice(0, MAX_APPS);

export class Watch {
  #file: string;
  #state: State = { since: {}, done: [], own: [] };
  #busy = false;

  constructor(dir: string) {
    this.#file = join(dir, "watch.json");
    mkdirSync(dir, { recursive: true });
    try { this.#state = { ...this.#state, ...JSON.parse(readFileSync(this.#file, "utf8")) }; } catch { /* ainda não existe */ }
  }

  #save() {
    writeFileSync(`${this.#file}.tmp`, JSON.stringify(this.#state));
    renameSync(`${this.#file}.tmp`, this.#file);
  }

  own(run: string | null) {
    if (!run || this.#state.own.includes(run)) return;
    this.#state.own = [...this.#state.own, run].slice(-KEEP);
    this.#save();
  }

  /** Uma volta. O Dify desligado não é erro: a próxima volta pega o que acabou no meio tempo. */
  async tick(ctx: Context, dify: Dify, now = Math.floor(Date.now() / 1000)): Promise<number> {
    if (this.#busy) return 0;
    this.#busy = true;
    let fired = 0;
    try {
      for (const name of watchedApps(ctx.config.watch)) {
        try { fired += await this.#app(ctx, dify, name, now); }
        catch (error) {
          if (!(error instanceof DifyError)) throw error;
          ctx.warn(`vigia do Dify, ${name}: ${error.message}`);
        }
      }
    } finally { this.#busy = false; }
    return fired;
  }

  async #app(ctx: Context, dify: Dify, name: string, now: number): Promise<number> {
    const app = await dify.find(ctx, ctx.config, name);
    if (!GRAPH_MODES.includes(app.mode)) throw new DifyError("só dá para acompanhar workflow e chatflow");
    const since = this.#state.since[app.id];
    if (since === undefined) {
      this.#state.since[app.id] = now;
      this.#save();
      return 0;
    }
    const { data } = await dify.runs(ctx, ctx.config, app.id, { triggered_from: "app-run", limit: PER_APP });
    const fresh = data.filter((run) => !ACTIVE.includes(run.status) && (run.finished_at ?? 0) >= since && !this.#state.done.includes(run.id) && !this.#state.own.includes(run.id));
    let fired = 0;
    // Da mais antiga para a mais nova, na ordem em que aconteceram.
    for (const { id } of fresh.reverse()) {
      const run = await dify.run(ctx, ctx.config, app.id, id);
      const good = run.status === "succeeded";
      fired += await ctx.fire({
        trigger: good ? "run_succeeded" : "run_failed", key: id,
        title: good ? `${app.name} terminou no Dify` : `${app.name} falhou no Dify`,
        body: JSON.stringify({ app: app.name, app_id: app.id, run_id: id, status: run.status, error: run.error ?? undefined, outputs: run.outputs, inputs: run.inputs }),
      });
      // Marcada só depois do aviso: se ele falhar, a próxima volta tenta de novo, e o daemon não repete a mesma `key`.
      this.#state.done = [...this.#state.done, id].slice(-KEEP);
      this.#save();
    }
    return fired;
  }
}
