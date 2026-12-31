// Sobe o programa de um pacote como o app o sobe, com o teste no lugar do daemon.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { afterEach } from "node:test";
import { fileURLToPath } from "node:url";

export const folder = (id: string) => new URL(`../../../../packages/${id}-plugin/plugin/`, import.meta.url);
export const temp = () => mkdtempSync(join(tmpdir(), "plugin-"));
export type Answer = (path: string, query?: any) => { status: number; body: unknown } | Promise<{ status: number; body: unknown }>;

const open: { kill(): void }[] = [];
afterEach(() => { for (const child of open.splice(0)) child.kill(); });

/** `answer` responde aos pedidos à API do daemon. */
export async function start(id: string, answer: Answer = () => ({ status: 200, body: [] }), config = {}, dir = temp()) {
  const program = fileURLToPath(new URL(`bin/${id}${process.platform === "win32" ? ".exe" : ""}`, folder(id)));
  const child = spawn(program, { cwd: dir, stdio: ["pipe", "pipe", "inherit"] });
  open.push(child);
  const calls: { method: string; path: string; query?: any; body?: any }[] = [];
  const waiting = new Map<number, (message: any) => void>();
  const send = (message: object) => child.stdin.write(JSON.stringify({ jsonrpc: "2.0", ...message }) + "\n");
  createInterface({ input: child.stdout }).on("line", async (line) => {
    // O daemon descarta uma linha maior.
    assert.ok(Buffer.byteLength(line) < 1024 * 1024);
    const message = JSON.parse(line);
    if (message.method === "api") {
      const { method, path, query, body } = message.params;
      calls.push({ method, path, ...(query && { query }), body });
      send({ id: message.id, result: await answer(path, query) });
    } else waiting.get(message.id)?.(message);
  });
  let last = 0;
  const request = (method: string, params: object) => new Promise<any>((resolve) => { waiting.set(++last, resolve); send({ id: last, method, params }); });
  await request("initialize", { api: 1, plugin: { id, version: "0.0.0" }, config, data_dir: dir, daemon: { version: "0.0.0" } });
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
