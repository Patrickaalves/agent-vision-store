// O ditado contra um Gemini simulado: o que vai para o serviço, e como a prévia e o texto final são montados.
import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";

import { Dictation } from "../../../../packages/gemini-transcribe-plugin/plugin/live.ts";

/** O lado do Google. Ele manda JSON em quadros binários, e `answer` diz o que responder ao fim da fala. */
class FakeGemini {
  static last: FakeGemini;
  static refuse = "";
  sent: any[] = [];
  closed = false;
  url: string;
  binaryType = "";
  onopen: (() => void) | null = null;
  onmessage: ((event: { data: ArrayBuffer }) => void) | null = null;
  onclose: ((event: { code: number; reason: string }) => void) | null = null;
  answer = () => {};

  constructor(url: string) {
    this.url = url;
    FakeGemini.last = this;
    setImmediate(() => (FakeGemini.refuse ? this.drop(1007, FakeGemini.refuse) : this.onopen?.()));
  }

  send(text: string) {
    const message = JSON.parse(text);
    this.sent.push(message);
    if (message.setup) setImmediate(() => this.say({ setupComplete: {} }));
    if (message.realtimeInput?.activityEnd) setImmediate(() => this.answer());
  }

  say(message: unknown) {
    const bytes = new TextEncoder().encode(JSON.stringify(message));
    this.onmessage?.({ data: bytes.buffer as ArrayBuffer });
  }

  interim(text: string) { this.say({ serverContent: { interimInputTranscription: { text } } }); }
  final(text: string) { this.say({ serverContent: { inputTranscription: { text } } }); }
  done() { this.say({ serverContent: { turnComplete: true } }); }
  drop(code: number, reason: string) { this.onclose?.({ code, reason }); }
  close() { this.closed = true; }
}

const real = globalThis.WebSocket;
beforeEach(() => {
  FakeGemini.refuse = "";
  globalThis.WebSocket = FakeGemini as unknown as typeof WebSocket;
});
afterEach(() => { globalThis.WebSocket = real; });

async function start(model = "verbatim", language: string | null = "pt") {
  const dictation = new Dictation("chave&1", { session: "s", model, language, words: ["Cargo.toml"] });
  await dictation.ready();
  return { dictation, gemini: FakeGemini.last };
}

test("abre com a chave, o idioma e o vocabulário, e só então começa a fala", async () => {
  const { gemini } = await start();
  const url = new URL(gemini.url);
  assert.equal(url.host, "generativelanguage.googleapis.com");
  assert.equal(url.searchParams.get("key"), "chave&1");
  assert.deepEqual(gemini.sent[0].setup.inputAudioTranscription, { mode: "VERBATIM", languageCodes: ["pt-BR"], customVocabulary: ["Cargo.toml"] });
  assert.deepEqual(gemini.sent[1], { realtimeInput: { activityStart: {} } });
});

test("no idioma automático, o serviço descobre qual é", async () => {
  const { gemini } = await start("smart", null);
  assert.equal(gemini.sent[0].setup.inputAudioTranscription.mode, "SMART");
  assert.deepEqual(gemini.sent[0].setup.inputAudioTranscription.languageCodes, []);
});

test("o áudio chega inteiro, em pedaços de até 100 ms", async () => {
  const { dictation, gemini } = await start();
  const pcm = Buffer.from(Array.from({ length: 7000 }, (_, i) => i % 251));
  dictation.audio(pcm);
  const pieces = gemini.sent.slice(2).map((m) => Buffer.from(m.realtimeInput.audio.data, "base64"));
  assert.deepEqual(pieces.map((p) => p.length), [3200, 3200, 600]);
  assert.ok(Buffer.concat(pieces).equals(pcm));
});

test("no literal, a prévia junta o que já é definitivo com o palpite do trecho", async () => {
  const { dictation, gemini } = await start();
  gemini.interim("abra o");
  assert.equal(dictation.text, "abra o");
  gemini.final("Abra o Cargo.toml");
  gemini.interim("e confira");
  assert.equal(dictation.text, "Abra o Cargo.toml e confira");
  gemini.answer = () => { gemini.final(", e confira a versão."); gemini.done(); };
  assert.equal(await dictation.finish(), "Abra o Cargo.toml, e confira a versão.");
  assert.ok(gemini.closed);
});

test("no Smart, cada texto definitivo substitui o anterior", async () => {
  const { dictation, gemini } = await start("smart");
  gemini.final("Compre leite e pão");
  gemini.answer = () => { gemini.final("- leite\n- pão"); gemini.done(); };
  assert.equal(await dictation.finish(), "- leite\n- pão");
});

test("uma chave recusada mostra o motivo do serviço", async () => {
  FakeGemini.refuse = "API key not valid.";
  await assert.rejects(start(), /API key not valid/);
});

test("se a conexão cai, o texto que já veio não se perde, e sem texto o motivo aparece", async () => {
  const { dictation, gemini } = await start();
  gemini.final("até aqui");
  gemini.drop(1011, "cota esgotada");
  assert.throws(() => dictation.audio(Buffer.alloc(10)), /cota esgotada/);
  assert.equal(await dictation.finish(), "até aqui");

  const empty = await start();
  empty.gemini.drop(1011, "");
  await assert.rejects(empty.dictation.finish(), /a conexão fechou \(1011\)/);
});
