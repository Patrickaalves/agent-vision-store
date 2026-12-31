// Monta a folha de um mascote a partir do corpo dele (`fontes/<nome>.mjs`), com os gestos do companheiro do agent-vision.
//
//   node fontes/mascote.mjs <nome> <pasta do agent-vision>
//
// Precisa do checkout do agent-vision com as dependências de `app/` instaladas, e do Playwright. O corpo é desenhado pelo mesmo
// componente do app, e cada animação é parada em quatro momentos do ciclo dela. O campo `css` do corpo, opcional, muda as cores do
// rosto: o app desenha os olhos com tinta escura, que some num pelo preto.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [name, checkout = "../agent-vision"] = process.argv.slice(2);
const app = resolve(checkout, "app");
const require = createRequire(join(app, "package.json"));
const { default: body } = await import(pathToFileURL(resolve(import.meta.dirname, `${name}.mjs`)).href);

const MOODS = ["resting", "working", "thinking", "writing", "reading", "command", "asking", "background", "retry", "done", "failed", "stalled"];
const FRAMES = 4;
/** Pontos da arte: num campo de conversa, um ponto é um pixel. O desenho do app tem 110 x 90 de área. */
const SIZE = [66, 54];
const DENSITY = 3;
const [WIDTH, HEIGHT] = SIZE.map((points) => points * DENSITY);

process.chdir(app);
const { createServer } = await import(pathToFileURL(require.resolve("vite")).href);
const vite = await createServer({ root: app, server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const { BODIES } = await vite.ssrLoadModule("/src/components/companion/mascots.tsx");
const { Companion } = await vite.ssrLoadModule("/src/components/companion/Companion.tsx");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const drawn = (html) => createElement("g", { dangerouslySetInnerHTML: { __html: html } });
BODIES[body.id] = { ...body, back: drawn(body.back), front: drawn(body.front) };
const figures = MOODS.flatMap((mood) => Array.from({ length: FRAMES }, () => renderToStaticMarkup(createElement(Companion, { mascot: body.id, mood }))));
await vite.close();

const css = readFileSync("src/styles/companion.css", "utf8");
// Fora do app não há tema: tons que se leem no claro e no escuro.
const page = `<!doctype html><style>${css}
:root { --ui-muted-foreground: #8790a6; --ui-background: #fff; --ui-foreground: #39415a; --ui-muted: #e4e7ef; --color-waiting: #2f9fb5; --color-running: #3f8fd6; --color-completed: #37a873; --color-failed: #d9544a; --brand: #2f9fb5; --av-ease-out: ease-out; --av-companion-spark: #e9a83a; }
body { margin: 0; display: flex; width: ${WIDTH * figures.length}px; }
.av-companion { width: ${WIDTH}px; height: ${HEIGHT}px; flex: none; overflow: hidden; --av-companion-spark: #e9a83a; }
${body.css ?? ""}
</style>${figures.join("")}`;

const { chromium } = await import("playwright").catch(() => createRequire("/")("playwright"));
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: WIDTH * figures.length, height: HEIGHT } });
await tab.setContent(page);
await tab.evaluate((frames) => {
  [...document.querySelectorAll("svg.av-companion")].forEach((figure, at) => {
    for (const animation of figure.getAnimations({ subtree: true })) {
      const { duration, direction, delay } = animation.effect.getComputedTiming();
      animation.pause();
      animation.currentTime = Math.max(0, delay) + ((at % frames) / frames) * duration * (direction === "alternate" ? 2 : 1);
    }
  });
}, FRAMES);
const folder = resolve(import.meta.dirname, `../packages/${body.id}-mascot`);
mkdirSync(folder, { recursive: true });
await tab.screenshot({ path: join(folder, `${body.id}.png`), omitBackground: true });
await browser.close();
const spec = { art: `${body.id}.png`, size: SIZE, foot: [26.4, 52.8], frames: FRAMES, seconds: 1.2, scale: 2.08, density: DENSITY, moods: MOODS };
writeFileSync(join(folder, "mascot.json"), `${JSON.stringify(spec, null, 2).replace(/\[\s+([\d.]+),\s+([\d.]+)\s+\]/g, "[$1, $2]")}\n`);
console.log(`${figures.length} quadros em ${folder}`);
