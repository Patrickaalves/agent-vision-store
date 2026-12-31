// O cliente da Open API do Dify (`/openapi/v1`). Todo pedido sai pelo `http/request` do daemon, que põe o token do Cofre: este código não o vê.
//
// As leituras usam as rotas REST. Só o início de uma execução passa pelo `/mcp` do Dify: ali a chave que evita rodar duas vezes vai no corpo, e
// na rota REST ela iria num cabeçalho que o daemon não deixa um plugin mandar.
import { randomUUID } from "node:crypto";
import { codes, PluginError, type Config, type Context } from "./av-plugin-sdk.ts";

export const DEFAULT_URL = "http://localhost";
const MCP_VERSION = "2025-06-18";
/** O máximo que o Dify aceita esperar por pedido. */
const WAIT_STEP = 10;
export const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export type Problem = "address" | "not_allowed" | "credential" | "offline" | "token" | "not_dify" | "workspace";

/** Um erro que a pessoa ou o agent entende. `problem` diz o passo da configuração que falta; `code`, o motivo que o Dify deu. */
export class DifyError extends Error {
  problem?: Problem;
  code?: string;
  status?: number;
  constructor(message: string, extra: { problem?: Problem; code?: string; status?: number } = {}) {
    super(message);
    Object.assign(this, extra);
  }
}

export interface App { id: string; name: string; description?: string; mode: string; updated_at?: string; workspace_id?: string }
export interface Page<T> { page: number; limit: number; total: number; has_more: boolean; data: T[] }
export interface Job {
  id: string; status: "running" | "paused" | "succeeded" | "failed" | "stopped"; run_id: string | null; conversation_id: string | null;
  answer: string | null; outputs: Record<string, unknown> | null; error: string | null; note: string | null;
  hints?: { summary: string; op: string; form?: { output_variable_name: string }[] | null }[];
}
export interface Run { id: string; status: string; error?: string | null; inputs?: unknown; outputs?: unknown; elapsed_time?: number; total_tokens?: number; created_at?: number; finished_at?: number }
export interface AppDetail extends App { input_schema: { properties?: Record<string, unknown>; required?: string[] }; published: boolean | null }
export interface Workspace { id: string; name: string; role?: string }

type Query = Record<string, string | number | undefined>;

export const GRAPH_MODES = ["workflow", "advanced-chat"];
export const finished = (job: Job) => job.status !== "running" && job.status !== "paused";

/** O endereço do Dify sem o caminho: aceita também o que se copia da barra do navegador. */
export function baseOf(config: Config): string {
  const raw = String(config.url || DEFAULT_URL).trim();
  let url: URL;
  try { url = new URL(raw); } catch { throw new DifyError(`\`${raw}\` não é um endereço. Use algo como ${DEFAULT_URL}`, { problem: "address" }); }
  if (url.protocol !== "http:" && url.protocol !== "https:") throw new DifyError("O endereço do Dify começa por http:// ou https://", { problem: "address" });
  return url.origin;
}

const parse = (text: string): any => { try { return JSON.parse(text); } catch { return undefined; } };

/** O erro do daemon, dito pelo que falta fazer. */
function bridgeError(error: unknown, base: string): DifyError {
  if (error instanceof DifyError) return error;
  const message = error instanceof Error ? error.message : String(error);
  if (error instanceof PluginError && error.code === codes.REFUSED) {
    if (message.includes("credencial")) return new DifyError("O token do Dify não está disponível no Cofre. Confira o nome dele em Acessos e extensões.", { problem: "credential" });
    return new DifyError(`O agent-vision ainda não deixa o plugin falar com ${base}. Libere esse endereço em Acessos e extensões. (${message})`, { problem: "not_allowed" });
  }
  return new DifyError(`Não deu para falar com o Dify em ${base}. Ele está ligado? (${message})`, { problem: "offline" });
}

const query = (params: Query) => {
  const list = Object.entries(params).filter(([, value]) => value !== undefined && value !== "");
  return list.length ? `?${new URLSearchParams(list.map(([key, value]) => [key, String(value)]))}` : "";
};

export class Dify {
  #workspace = new Map<string, string>();
  #next = 1;

  clear() { this.#workspace.clear(); }

  async get<T>(ctx: Context, config: Config, path: string, params: Query = {}): Promise<T> {
    const base = baseOf(config);
    let reply;
    try { reply = await ctx.http("GET", `${base}/openapi/v1${path}${query(params)}`, { headers: { accept: "application/json" } }); }
    catch (error) { throw bridgeError(error, base); }
    return this.#read(reply, base) as T;
  }

  #read(reply: { status: number; text: string }, base: string): unknown {
    const body = parse(reply.text);
    if (reply.status === 401) throw new DifyError("O Dify recusou o token. Crie outro em Conta → Tokens de acesso pessoal e troque o valor no Cofre.", { problem: "token", status: 401 });
    if (reply.status >= 200 && reply.status < 300 && body && typeof body === "object") return body;
    if (body?.code) throw new DifyError(`O Dify respondeu: ${body.message ?? body.code}`, { code: body.code, status: reply.status });
    if (reply.status >= 502 && reply.status <= 504) throw new DifyError(`O Dify em ${base} ainda está subindo (HTTP ${reply.status}). Tente de novo em um minuto.`, { problem: "offline", status: reply.status });
    throw new DifyError(`O endereço ${base} não respondeu como a Open API do Dify (HTTP ${reply.status}). Ela existe a partir do Dify 1.21.`, { problem: "not_dify", status: reply.status });
  }

  /** O que a pessoa precisa saber da conexão. Não lança: o que falta vem em `problem`. */
  async status(ctx: Context, config: Config) {
    const out: Record<string, unknown> & { ready: boolean } = { ready: false };
    try {
      out.url = baseOf(config);
      const version = await this.get<{ version?: string; edition?: string }>(ctx, config, "/_version");
      Object.assign(out, { version: version.version, edition: version.edition });
      const { data } = await this.get<Page<Workspace>>(ctx, config, "/workspaces", { limit: 100 });
      const chosen = String(config.workspace ?? "").trim();
      const found = chosen ? data.find((w) => w.id === chosen || w.name === chosen) : data[0];
      // O nome só importa para escolher: com um workspace só, ele não vai para o agent.
      if (data.length > 1) out.workspaces = data.map(({ id, name }) => ({ id, name }));
      if (!found) throw new DifyError(chosen ? `O token não alcança o workspace \`${chosen}\`.` : "O token não alcança nenhum workspace.", { problem: "workspace" });
      Object.assign(out, { workspace_id: found.id, role: found.role, ready: true });
    } catch (error) {
      const known = bridgeError(error, String(out.url ?? config.url ?? DEFAULT_URL));
      Object.assign(out, { problem: known.problem ?? "not_dify", message: known.message });
    }
    return out;
  }

  async workspace(ctx: Context, config: Config): Promise<string> {
    const key = `${baseOf(config)} ${String(config.workspace ?? "").trim()}`;
    const known = this.#workspace.get(key);
    if (known) return known;
    const status = await this.status(ctx, config);
    if (!status.ready) throw new DifyError(String(status.message), { problem: status.problem as Problem });
    this.#workspace.set(key, status.workspace_id as string);
    return status.workspace_id as string;
  }

  async apps(ctx: Context, config: Config, filter: { name?: string; mode?: string; page?: number; limit?: number } = {}): Promise<Page<App>> {
    return this.get(ctx, config, "/apps", { workspace_id: await this.workspace(ctx, config), limit: 20, ...filter });
  }

  /** Um app pelo id ou pelo nome. Dois com o mesmo nome é erro: rodar o errado seria pior. */
  async find(ctx: Context, config: Config, idOrName: string): Promise<{ id: string; name: string; mode: string }> {
    const wanted = idOrName.trim();
    if (!wanted) throw new DifyError("Diga o `app`: o id ou o nome dele.");
    if (UUID.test(wanted)) {
      const { info } = await this.get<{ info: App }>(ctx, config, `/apps/${wanted}`, { fields: "info" });
      return info;
    }
    const { data } = await this.apps(ctx, config, { name: wanted.slice(0, 200), limit: 100 });
    const same = data.filter((app) => app.name.toLowerCase() === wanted.toLowerCase());
    if (same.length === 1) return same[0]!;
    if (same.length > 1) throw new DifyError(`Há ${same.length} apps chamados \`${wanted}\`. Use o id: ${same.map((app) => app.id).join(", ")}`);
    const near = data.slice(0, 5).map((app) => `\`${app.name}\``).join(", ");
    throw new DifyError(`Nenhum app do Dify se chama \`${wanted}\`.${near ? ` Parecidos: ${near}` : ""}`);
  }

  /** Só as entradas do app. O Dify manda o corpo inteiro do pedido, com elas em `inputs` e, num chatflow, a mensagem ao lado. */
  async describe(ctx: Context, config: Config, idOrName: string): Promise<AppDetail> {
    const { id } = await this.find(ctx, config, idOrName);
    const { info, input_schema } = await this.get<{ info: App; input_schema?: { properties?: { inputs?: AppDetail["input_schema"] } } }>(ctx, config, `/apps/${id}`);
    return { ...info, input_schema: input_schema?.properties?.inputs ?? {}, published: await this.#published(ctx, config, info) };
  }

  /** `null`: este token não pode ver as versões, ou o modo do app não tem versão. */
  async #published(ctx: Context, config: Config, app: App): Promise<boolean | null> {
    if (!GRAPH_MODES.includes(app.mode)) return null;
    try {
      const { data } = await this.get<{ data: { current: boolean }[] }>(ctx, config, `/apps/${app.id}/versions`, { limit: 1 });
      return data.length > 0;
    } catch (error) {
      if (error instanceof DifyError && error.status === 403) return null;
      throw error;
    }
  }

  /** Começa uma execução do app publicado e devolve o job dela, sem esperar. */
  async start(ctx: Context, config: Config, app: { id: string; mode: string }, input: Record<string, unknown>, key: string = randomUUID()): Promise<Job> {
    const base = baseOf(config);
    const op = app.mode === "workflow" ? "run.console_app.workflow" : "run.console_app.advanced_chat";
    const id = this.#next++;
    const send = () => ctx.http("POST", `${base}/openapi/v1/mcp`, {
      headers: { accept: "application/json, text/event-stream", "mcp-protocol-version": MCP_VERSION },
      json: {
        jsonrpc: "2.0", id, method: "tools/call",
        params: { name: "dify_write", arguments: { op, input: { ...input, app_id: app.id, wait_seconds: 0, idempotency_key: key } } },
      },
    });
    let reply;
    // Com a mesma chave, repetir não roda de novo: o Dify devolve o primeiro job.
    try { reply = await send().catch((error) => { if (error instanceof PluginError && error.code === codes.REFUSED) throw error; return send(); }); }
    catch (error) { throw bridgeError(error, base); }
    const body = this.#read(reply, base) as any;
    const text = String(body.result?.content?.[0]?.text ?? "");
    if (body.error || body.result?.isError) {
      const why = parse(text);
      throw new DifyError(`O Dify não começou a execução: ${why?.message ?? (text || body.error?.message || "sem motivo")}`, { code: why?.code, status: why?.status });
    }
    const job = body.result?.structuredContent ?? parse(text);
    if (job?.id) return job as Job;
    // O MCP do Dify corta o texto grande, que só acontece ao repetir a chave de uma execução pronta. O id vem antes do corte.
    const cut = /"id": ?"([0-9a-f-]{36})", ?"status"/.exec(text);
    if (cut) return this.job(ctx, config, app.id, cut[1]!, 0);
    throw new DifyError("O Dify respondeu à execução num formato que este plugin não conhece.");
  }

  job(ctx: Context, config: Config, app: string, job: string, seconds: number): Promise<Job> {
    return this.get(ctx, config, `/apps/${app}/jobs/${encodeURIComponent(job)}:wait`, { wait_seconds: seconds });
  }

  /** Espera o job acabar ou pausar, até `seconds`. Ao fim do prazo, devolve como ele está. */
  async wait(ctx: Context, config: Config, app: string, id: string, seconds: number): Promise<Job> {
    const end = Date.now() + seconds * 1000;
    for (;;) {
      const left = Math.floor((end - Date.now()) / 1000);
      const job = await this.job(ctx, config, app, id, Math.max(0, Math.min(WAIT_STEP, left)));
      if (job.status !== "running" || Date.now() + 1000 >= end) return job;
    }
  }

  runs(ctx: Context, config: Config, app: string, filter: { status?: string; triggered_from: "app-run" | "debugging"; limit: number }): Promise<{ data: Run[]; has_more: boolean }> {
    return this.get(ctx, config, `/apps/${app}/runs`, filter);
  }

  /** Uma execução com o que serve para entendê-la. O Dify manda também quem a rodou e o grafo inteiro, que ficam de fora. */
  async run(ctx: Context, config: Config, app: string, id: string): Promise<Run> {
    const { status, inputs, outputs, error, elapsed_time, total_tokens, created_at, finished_at } = await this.get<Run>(ctx, config, `/apps/${app}/runs/${encodeURIComponent(id)}`);
    return { id, status, inputs, outputs, error, elapsed_time, total_tokens, created_at, finished_at };
  }

  async nodes(ctx: Context, config: Config, app: string, run: string) {
    const { data } = await this.get<{ data: Record<string, any>[] }>(ctx, config, `/apps/${app}/runs/${encodeURIComponent(run)}/nodes`);
    return data;
  }
}
