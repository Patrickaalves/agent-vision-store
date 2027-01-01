// Um ditado pelo Gemini Transcribe Live 1 (https://ai.google.dev/gemini-api/docs/live-api/live-transcribe).
//
// O áudio vai direto ao Google por WebSocket. O usuário diz quando começa e acaba (o botão do ditado), então a detecção de fala do
// serviço fica desligada: uma pausa não corta a frase.
import { PluginError } from "./av-plugin-sdk.ts";

const MODEL = "models/gemini-transcribe-live-1";
const LIVE = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent";

const LANGUAGES: Record<string, string> = { pt: "pt-BR", en: "en-US", es: "es-419", it: "it-IT" };
/** 100 ms de PCM de 16 bits a 16 kHz, o pedaço que o guia recomenda. */
const PIECE = 3200;
const OPEN_MS = 15_000;
/** Depois do fim da fala: o máximo de espera, o de quando nada foi ouvido, e o silêncio do serviço que encerra. */
const FINISH_MS = 10_000;
const NOTHING_MS = 5_000;
const QUIET_MS = 1_500;

export interface Start { session: string; model: string | null; language: string | null; words: string[] }
interface Content { interimInputTranscription?: { text?: string }; inputTranscription?: { text?: string }; turnComplete?: boolean }

export class Dictation {
  #socket: WebSocket;
  #smart: boolean;
  /** O que já é definitivo, e o palpite do trecho em curso. */
  #final = "";
  #interim = "";
  #heard = false;
  /** Por que a conexão caiu. `null`: aberta. */
  #closed: string | null = null;
  #ready = Promise.withResolvers<void>();
  #changed: (complete: boolean) => void = () => {};

  constructor(key: string, { model, language, words }: Start) {
    this.#smart = model === "smart";
    this.#ready.promise.catch(() => {});
    this.#socket = new WebSocket(`${LIVE}?key=${encodeURIComponent(key)}`);
    this.#socket.binaryType = "arraybuffer";
    this.#socket.onopen = () => this.#send({
      setup: {
        model: MODEL,
        generationConfig: { responseModalities: ["TEXT"] },
        realtimeInputConfig: { automaticActivityDetection: { disabled: true } },
        inputAudioTranscription: {
          mode: this.#smart ? "SMART" : "VERBATIM",
          languageCodes: language ? [LANGUAGES[language] ?? language] : [],
          customVocabulary: words,
        },
      },
    });
    this.#socket.onmessage = ({ data }) => {
      const message = JSON.parse(typeof data === "string" ? data : new TextDecoder().decode(data as ArrayBuffer));
      if (message.setupComplete) {
        this.#send({ realtimeInput: { activityStart: {} } });
        this.#ready.resolve();
      }
      if (message.serverContent) this.#read(message.serverContent as Content);
    };
    this.#socket.onclose = ({ code, reason }) => {
      this.#closed = reason || `a conexão fechou (${code})`;
      this.#ready.reject(new PluginError(this.#closed));
      this.#changed(true);
    };
  }

  #send(message: unknown) { this.#socket.send(JSON.stringify(message)); }

  #read({ interimInputTranscription, inputTranscription, turnComplete }: Content) {
    if (interimInputTranscription) this.#interim = interimInputTranscription.text ?? "";
    if (inputTranscription) {
      const text = inputTranscription.text ?? "";
      // No Smart vem sempre o texto inteiro, já corrigido; no literal, só o trecho que acabou.
      this.#final = this.#smart ? text : join(this.#final, text);
      this.#interim = "";
    }
    if (interimInputTranscription || inputTranscription) this.#heard = true;
    if (inputTranscription || turnComplete) this.#changed(!!turnComplete);
  }

  get text() { return join(this.#final, this.#interim); }

  async ready() {
    const timer = setTimeout(() => {
      this.#ready.reject(new PluginError("o serviço não respondeu a tempo"));
      this.close();
    }, OPEN_MS);
    try { await this.#ready.promise; } finally { clearTimeout(timer); }
  }

  audio(pcm: Buffer) {
    if (this.#closed !== null) throw new PluginError(this.#closed);
    for (let at = 0; at < pcm.length; at += PIECE) {
      this.#send({ realtimeInput: { audio: { data: pcm.subarray(at, at + PIECE).toString("base64"), mimeType: "audio/pcm;rate=16000" } } });
    }
  }

  /** O fim da fala e o texto definitivo. Se ele não vier, vale o último palpite. */
  async finish() {
    if (this.#closed === null) {
      const { promise, resolve } = Promise.withResolvers<void>();
      const limit = setTimeout(resolve, this.#heard ? FINISH_MS : NOTHING_MS);
      let quiet: ReturnType<typeof setTimeout> | undefined;
      this.#changed = (complete) => {
        clearTimeout(quiet);
        if (complete) resolve();
        else quiet = setTimeout(resolve, QUIET_MS);
      };
      this.#send({ realtimeInput: { activityEnd: {} } });
      await promise;
      clearTimeout(limit);
      clearTimeout(quiet);
    }
    const failed = this.#closed;
    this.close();
    if (failed !== null && !this.text) throw new PluginError(failed);
    return this.text;
  }

  close() {
    this.#socket.onclose = null;
    this.#closed ??= "o ditado já acabou";
    this.#socket.close();
  }
}

function join(before: string, next: string) {
  if (!before || !next) return before || next;
  return /\s$/.test(before) || /^[\s.,;:!?)]/.test(next) ? before + next : `${before} ${next}`;
}
