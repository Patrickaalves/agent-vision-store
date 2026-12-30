// Desenha o visual Espaço (`packages/space-skin/skin/`): os SVG e o `skin.json` saem daqui. Não edite o SVG à mão.
//
//   node fontes/espaco.mjs           grava os arquivos
//   node fontes/espaco.mjs --check   só diz o que está diferente
//
// O contorno dos terrenos e o sorteio vêm do gerador da Ilha, do agent-vision (`app/scripts/ilha.mjs`).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const DIR = resolve(import.meta.dirname, "../packages/space-skin/skin");
const TAU = 2 * Math.PI;

const n = (value) => String(Math.round(value * 10) / 10 || 0);
const svg = (width, height, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${body}</svg>\n`;
const at = (x, y, scale, body) => `<g transform="translate(${n(x)} ${n(y)})${scale === 1 ? "" : ` scale(${scale})`}">${body}</g>`;

/** Sorteio que dá sempre o mesmo resultado: o desenho não pode mudar a cada vez que se roda. */
function dice(seed) {
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), state | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return { next, between: (a, b) => a + next() * (b - a), pick: (list) => list[Math.floor(next() * list.length)] };
}
const seed = (text) => [...text].reduce((sum, letter) => sum * 31 + letter.charCodeAt(0), 7);

/** Uma curva fechada e macia que passa perto dos pontos. */
function smooth(points) {
  const middle = points.map(([x, y], i) => [(x + points[(i + 1) % points.length][0]) / 2, (y + points[(i + 1) % points.length][1]) / 2]);
  const last = middle.at(-1);
  return `M${n(last[0])} ${n(last[1])}${points.map(([x, y], i) => `Q${n(x)} ${n(y)} ${n(middle[i][0])} ${n(middle[i][1])}`).join("")}Z`;
}

// ---- As luas

/** `glow` é a cor do que brilha: cristal, cogumelo ou luz. */
const LANDS = {
  "": { rock: "#8d90a6", dark: "#666a82", edge: "#d9dbe8", low: "#a9acc0", ground: "#bcbfd0", light: "#d0d2df", hole: "#969ab0", glow: "#8fe3ff" },
  mars: { rock: "#a9512f", dark: "#7d3820", edge: "#f0a878", low: "#c4683f", ground: "#d67c4f", light: "#e5966a", hole: "#b0593a", glow: "#ffd27a" },
  ice: { rock: "#5f8fb8", dark: "#446c94", edge: "#eafaff", low: "#a6d5ea", ground: "#c0e6f4", light: "#dcf4fb", hole: "#97c9e0", glow: "#ffffff" },
  violet: { rock: "#6d4a9c", dark: "#4f3378", edge: "#d6b4f7", low: "#8a63bd", ground: "#9d76cf", light: "#b592e0", hole: "#7c57ad", glow: "#7dffcf" },
};

const HOME = { size: [420, 330], ground: { cx: 210, cy: 206, rx: 186, ry: 66, phase: 0.6 }, places: { house: [128, 216], mill: [226, 226], tower: [318, 216] } };
const TERRAINS = [
  { name: "moon-small", size: [330, 260], ground: { cx: 165, cy: 128, rx: 142, ry: 56, phase: 2.4 }, plants: [[62, 124, 0.8]], litter: 5,
    spots: [[110, 146], [226, 152]], places: { corner: [258, 134], sky: [165, 52], dock: [34, 206], mail: [34, 96], flag: [290, 122] } },
  { name: "moon-large", size: [500, 330], ground: { cx: 250, cy: 150, rx: 226, ry: 88, phase: 4.1 }, plants: [[78, 138, 1], [428, 130, 0.9]], litter: 9,
    spots: [[176, 160], [290, 150], [238, 208], [382, 184], [108, 196]], places: { corner: [384, 196], sky: [250, 54], dock: [44, 262], mail: [30, 120], flag: [330, 106] } },
  { name: "moon-huge", size: [700, 440], ground: { cx: 350, cy: 208, rx: 318, ry: 122, phase: 5.2 }, plants: [[108, 154, 1], [300, 112, 0.85], [556, 136, 0.95]], litter: 15,
    spots: [[350, 254], [350, 154], [208, 154], [492, 154], [278, 204], [422, 204], [138, 204], [562, 204], [208, 254], [492, 254], [278, 302], [422, 302]],
    places: { corner: [588, 268], sky: [350, 88], dock: [64, 340], mail: [34, 188], flag: [260, 124] } },
];

const POINTS = 44;
const coast = (phase, angle) => 0.955 + 0.028 * Math.sin(3 * angle + phase) + 0.017 * Math.sin(5 * angle + 2.1 * phase);
function outline({ cx, cy, rx, ry, phase }, grow = 0, down = 0) {
  return Array.from({ length: POINTS }, (_, i) => {
    const angle = (i / POINTS) * TAU;
    const reach = coast(phase, angle);
    return [cx + Math.cos(angle) * (rx * reach + grow), cy + down + Math.sin(angle) * (ry * reach + grow * 0.55)];
  });
}
function onGround({ cx, cy, rx, ry, phase }, [x, y], margin) {
  const [u, v] = [(x - cx) / rx, (y - cy) / ry];
  return Math.hypot(u, v) <= coast(phase, Math.atan2(v, u)) - margin / rx;
}

/** A rocha de baixo: pendurada, em pontas, porque ali não há mar. `depth` é até onde ela desce. */
function hanging(ground, depth, color, narrow, roll) {
  const front = outline(ground).slice(0, POINTS / 2 + 1);
  const teeth = 9;
  const bottom = Array.from({ length: teeth + 1 }, (_, i) => {
    const side = 1 - (2 * i) / teeth;
    const drop = Math.sqrt(1 - side * side * 0.96) * depth * (i % 2 ? 1 : 0.72) * roll.between(0.86, 1);
    return [ground.cx + side * ground.rx * narrow, ground.cy + ground.ry * 0.35 + drop];
  });
  return `<path d="M${front.map(([x, y]) => `${n(x)} ${n(y)}`).join("L")}L${[...bottom].reverse().map(([x, y]) => `${n(x)} ${n(y)}`).join("L")}Z" fill="${color}" stroke="${color}" stroke-width="5" stroke-linejoin="round"/>`;
}

const shadow = (rx, ry, x = 5) => `<ellipse cx="${x}" cy="1" rx="${rx}" ry="${ry}" fill="#0b0d26" opacity=".25"/>`;
const crater = (rx, { hole, edge }) => `<ellipse rx="${n(rx)}" ry="${n(rx * 0.42)}" fill="${edge}" opacity=".75"/><ellipse cy="1.6" rx="${n(rx * 0.84)}" ry="${n(rx * 0.31)}" fill="${hole}"/>`;
const pebble = ({ rock, edge }) => `<ellipse rx="7" ry="4.2" fill="${rock}"/><ellipse cx="-1" cy="-1.4" rx="5" ry="2.6" fill="${edge}"/>`;

function crystal({ glow, edge }, tall) {
  const shard = (x, w, h, tilt) => `<g transform="translate(${x} 0) rotate(${tilt})"><path d="M${-w} 0L${-w} ${-h * 0.7}L0 ${-h}L${w} ${-h * 0.7}L${w} 0Z" fill="${glow}"/><path d="M0 ${-h}L${w} ${-h * 0.7}L${w} 0H0Z" fill="${edge}" opacity=".45"/><path d="M${-w * 0.4} ${-h * 0.16}V${-h * 0.68}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/></g>`;
  return `${shadow(24, 7)}<ellipse cy="-20" rx="34" ry="34" fill="${glow}" opacity=".14"/>${shard(-13, 7, 34 * tall, -14)}${shard(13, 7, 40 * tall, 13)}${shard(0, 9, 62 * tall, 0)}`;
}
const dish = `${shadow(22, 6)}<path d="M-13 0L0-30L13 0" fill="none" stroke="#5b5f7a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(0 -36) rotate(-32)"><path d="M-27-3A27 24 0 0 0 27-3Z" fill="#eef0f8"/><path d="M4-3H27A27 24 0 0 1 6 20Z" fill="#c9cde0"/><ellipse cy="-3" rx="27" ry="6.5" fill="#aeb3cb"/><path d="M0-4V-21" stroke="#5b5f7a" stroke-width="3" stroke-linecap="round"/><circle cy="-23" r="4" fill="#ff6b6b"/></g>`;
const mushroom = ({ glow }) => {
  const one = (x, h, r) => `<g transform="translate(${x} 0)"><path d="M0 0V${-h}" stroke="#e9ddff" stroke-width="${n(r * 0.42)}" stroke-linecap="round"/><path d="M${-r} ${-h}a${r} ${n(r * 0.92)} 0 0 1 ${2 * r} 0Q0 ${n(-h + r * 0.4)} ${-r} ${-h}Z" fill="${glow}"/><circle cx="${n(-r * 0.4)}" cy="${n(-h - r * 0.42)}" r="${n(r * 0.17)}" fill="#fff" opacity=".85"/><circle cx="${n(r * 0.3)}" cy="${n(-h - r * 0.55)}" r="${n(r * 0.12)}" fill="#fff" opacity=".85"/></g>`;
  return `${shadow(26, 7)}<ellipse cy="-30" rx="38" ry="34" fill="${glow}" opacity=".12"/>${one(16, 24, 13)}${one(-17, 18, 11)}${one(-1, 46, 21)}`;
};
const plant = (land) => (land === "" ? dish : land === "violet" ? mushroom(LANDS[land]) : crystal(LANDS[land], land === "ice" ? 1.1 : 0.9));

function moon({ name, size: [width, height], ground, plants, litter: many, spots, places }, land) {
  const look = LANDS[land];
  const roll = dice(seed(name + land));
  // Quem pisa e o que o app põe em cima ficam livres.
  const busy = [...spots, ...Object.values(places), ...plants];
  const litter = [];
  for (let tries = 0; litter.length < many && tries < 400; tries++) {
    const spot = [roll.between(0, width), roll.between(0, height)];
    if (!onGround(ground, spot, 36)) continue;
    if (busy.some(([x, y]) => Math.hypot(x - spot[0], (y - spot[1]) * 1.7) < 36) || litter.some(([x, y]) => Math.hypot(x - spot[0], (y - spot[1]) * 1.7) < 44)) continue;
    litter.push(spot);
  }
  const depth = height - ground.cy - ground.ry * 0.35 - 8;
  const inner = { ...ground, cx: ground.cx - 8, cy: ground.cy - 5, phase: ground.phase + 1.3 };
  const things = [
    ...litter.map(([x, y]) => [y, at(x, y, 1, roll.next() > 0.35 ? crater(roll.between(9, 19), look) : pebble(look))]),
    ...plants.map(([x, y, scale]) => [y, at(x, y, scale, plant(land))]),
  ].sort((a, b) => a[0] - b[0]);
  return svg(width, height,
    `<path d="${smooth(outline(ground, 9, 6))}" fill="${look.glow}" opacity=".1"/>`
    + hanging(ground, depth, look.dark, 0.78, roll) + hanging(ground, depth * 0.62, look.rock, 0.88, roll)
    + `<path d="${smooth(outline(ground))}" fill="${look.edge}"/><path d="${smooth(outline(ground, -12, -2))}" fill="${look.low}"/><path d="${smooth(outline(ground, -15, -4.5))}" fill="${look.ground}"/><path d="${smooth(outline(inner, -46))}" fill="${look.light}"/>`
    + things.map(([, body]) => body).join(""));
}

// ---- O céu

const SKY = [960, 640];
/** O ladrilho emenda nas bordas: o que passa de um lado volta do outro. */
function sky({ deep, clouds, star }) {
  const [width, height] = SKY;
  const roll = dice(97);
  const wrapped = (x, y, reach, body) => [-width, 0, width].flatMap((dx) => [-height, 0, height].map((dy) => [x + dx, y + dy]))
    .filter(([px, py]) => px > -reach && px < width + reach && py > -reach && py < height + reach).map(([px, py]) => body(px, py)).join("");
  const nebula = Array.from({ length: 8 }, (_, i) => {
    const rx = roll.between(120, 230);
    const ry = rx * roll.between(0.3, 0.45);
    const phase = roll.between(0, 6);
    return wrapped(roll.between(0, width), ((i + 0.5) * height) / 8, rx * 1.3, (x, y) => `<path d="${smooth(Array.from({ length: 18 }, (_, k) => {
      const angle = (k / 18) * TAU;
      const wave = 1 + 0.13 * Math.sin(3 * angle + phase) + 0.07 * Math.sin(5 * angle + 2 * phase);
      return [x + Math.cos(angle) * rx * wave, y + Math.sin(angle) * ry * wave];
    }))}" fill="${clouds[i % clouds.length]}" opacity=".5"/>`);
  });
  const small = [];
  for (let i = 0; i < 90; i++) {
    const r = roll.pick([0.9, 1.2, 1.7]);
    small.push(wrapped(roll.between(0, width), roll.between(0, height), 4, (x, y) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" opacity="${roll.pick([0.45, 0.7, 0.95])}"/>`));
  }
  const bright = Array.from({ length: 9 }, () => {
    const r = roll.between(5, 9);
    return wrapped(roll.between(0, width), roll.between(0, height), 12, (x, y) => `<path d="M${n(x)} ${n(y - r)}Q${n(x)} ${n(y)} ${n(x + r)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y + r)}Q${n(x)} ${n(y)} ${n(x - r)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y - r)}Z"/>`);
  });
  return svg(width, height, `<path d="M0 0H${width}V${height}H0Z" fill="${deep}"/>${nebula.join("")}<g fill="${star}">${small.join("")}${bright.join("")}</g>`);
}

// ---- As peças

const GLASS = ["#a8e4ff", "#ffe08a"];
/** A casa é uma cúpula de vidro com uma escotilha. */
const dome = (glass) => `<ellipse cx="64" cy="109" rx="50" ry="8" fill="#0b0d26" opacity=".25"/><path d="M14 92a46 46 0 0 1 92 0Z" fill="${glass}"/><path d="M60 46a46 46 0 0 1 46 46H76Q80 62 60 46Z" fill="#fff" opacity=".22"/>`
  + '<path d="M60 46V92M22 68Q60 80 98 68M14 92a46 46 0 0 1 92 0" fill="none" stroke="#eef0f8" stroke-width="4" stroke-linecap="round"/><path d="M8 90H112V102a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6Z" fill="#eef0f8"/><path d="M80 90H112V102a6 6 0 0 1-6 6H80Z" fill="#c9cde0"/>'
  + '<rect x="47" y="72" width="26" height="36" rx="13" fill="#5b5f7a"/><rect x="51" y="76" width="18" height="32" rx="9" fill="#3b3f58"/><circle cx="65" cy="94" r="1.8" fill="#ffd27a"/><path d="M60 46V30" stroke="#5b5f7a" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="27" r="4.5" fill="#ff6b6b"/><path d="M20 98H36M84 98H100" stroke="#8fe3ff" stroke-width="3.4" stroke-linecap="round"/>';

/** O farol é um foguete na base, com a luz na escotilha. */
const LAMP = '<circle cx="32" cy="46" r="10" fill="#ffe27a"/><circle cx="29" cy="43" r="3" fill="#fff" opacity=".8"/>';
const rocket = '<ellipse cx="35" cy="165" rx="27" ry="6" fill="#0b0d26" opacity=".25"/><path d="M14 120L2 150V160L16 150ZM50 120L62 150V160L48 150Z" fill="#d5563f"/><path d="M24 152h16l4 12H20Z" fill="#5b5f7a"/><path d="M32 4C48 22 52 52 52 88C52 116 48 140 44 152H20C16 140 12 116 12 88C12 52 16 22 32 4Z" fill="#f3f4fa"/><path d="M32 4C48 22 52 52 52 88C52 116 48 140 44 152H34C40 120 42 40 32 4Z" fill="#c9cde0"/>'
  + '<path d="M32 4C39 12 44 22 47 33H17C20 22 25 12 32 4Z" fill="#d5563f"/><path d="M32 4C39 12 44 22 47 33H37C37 22 35 12 32 4Z" fill="#b4432e"/><circle cx="32" cy="46" r="14" fill="#5b5f7a"/><path d="M13 104h38M15 124h34" stroke="#8fe3ff" stroke-width="4"/>';

/** O moinho é um radar que gira. */
const radar = (turn) => {
  const wide = Math.cos((turn * Math.PI) / 180);
  const reach = 30 * Math.abs(wide) + 5;
  return `<ellipse cx="51" cy="111" rx="23" ry="6" fill="#0b0d26" opacity=".25"/><path d="M34 110L42 58h8l8 52Z" fill="#eef0f8"/><path d="M47 58h3l8 52H49Z" fill="#c9cde0"/><path d="M37 92h18M39 76h14" stroke="#5b5f7a" stroke-width="3"/>`
    + `<ellipse cx="46" cy="38" rx="${n(reach)}" ry="28" fill="${wide >= 0 ? "#dfe2f0" : "#a5aac4"}"/><ellipse cx="${n(46 + 3 * wide)}" cy="38" rx="${n(reach * 0.78)}" ry="22" fill="${wide >= 0 ? "#b3b8d0" : "#8d92ae"}"/><path d="M46 38L${n(46 + 24 * Math.sin((turn * Math.PI) / 180))} 38" stroke="#5b5f7a" stroke-width="3.4" stroke-linecap="round"/><circle cx="${n(46 + 24 * Math.sin((turn * Math.PI) / 180))}" cy="38" r="4" fill="#ff6b6b"/><circle cx="46" cy="60" r="5" fill="#5b5f7a"/>`;
};

/** O barco é um disco voador, com os lugares na frente da cúpula. */
const saucer = '<ellipse cx="52" cy="42" rx="30" ry="4" fill="#8fe3ff" opacity=".35"/><path d="M26 18a26 17 0 0 1 52 0Z" fill="#a8e4ff" opacity=".75"/><ellipse cx="52" cy="24" rx="49" ry="12" fill="#c9cde0"/><ellipse cx="52" cy="21" rx="49" ry="10" fill="#f3f4fa"/><ellipse cx="52" cy="19" rx="27" ry="5" fill="#aeb3cb"/><g fill="#ffd27a"><circle cx="16" cy="25" r="2.8"/><circle cx="34" cy="29.5" r="2.8"/><circle cx="52" cy="31" r="2.8"/><circle cx="70" cy="29.5" r="2.8"/><circle cx="88" cy="25" r="2.8"/></g>';

/** A nuvem é uma chuva de meteoros. */
const storm = (step) => `<g>${Array.from({ length: 5 }, (_, i) => {
  const fall = ((step + i * 2) % 3) * 11;
  const [x, y] = [30 + i * 25 - fall * 0.5, 22 + (i % 2) * 24 + fall];
  return `<path d="M${n(x)} ${n(y)}l17-30" stroke="#ffb55c" stroke-width="7" stroke-linecap="round" opacity=".4"/><path d="M${n(x)} ${n(y)}l10-18" stroke="#ffd98a" stroke-width="5" stroke-linecap="round"/><circle cx="${n(x)}" cy="${n(y)}" r="7" fill="#8a5a4a"/><circle cx="${n(x - 2)}" cy="${n(y - 2)}" r="3" fill="#b98268"/>`;
}).join("")}</g>`;

const strip = ([width, height], frames) => svg(width * frames.length, height, frames.map((body, i) => at(i * width, 0, 1, body)).join(""));
const lit = (body, light) => body + light;

const PIECES = {
  house: { size: [120, 118], foot: [60, 108], art: svg(120, 118, dome(GLASS[0])), night: svg(120, 118, dome(GLASS[1])) },
  tower: { size: [64, 172], foot: [32, 164], light: [32, 46], art: svg(64, 172, rocket + LAMP), night: svg(64, 172, lit(rocket, LAMP)) },
  mill: { size: [92, 118], foot: [46, 110], frames: 8, seconds: 2.4, art: strip([92, 118], [0, 45, 90, 135, 180, 225, 270, 315].map(radar)) },
  cloud: { size: [150, 112], foot: [75, 110], frames: 3, seconds: 0.6, art: strip([150, 112], [0, 1, 2].map(storm)) },
  boat: { size: [104, 50], foot: [52, 40], seats: [[38, 18], [66, 18]], art: svg(104, 50, saucer) },
};

function draw() {
  const files = new Map();
  const add = (name, body) => (files.set(name, body), name);
  const spots = ({ spots, places }) => ({ spots, places });
  const spec = {
    base: "island",
    sea: ["#3b3f8f", "#0f1234"],
    water: {
      art: add("sky.svg", sky({ deep: "#3b3f8f", clouds: ["#4a47a3", "#34408f", "#5a4aa8"], star: "#ffffff" })),
      night: add("sky-night.svg", sky({ deep: "#0f1234", clouds: ["#1a1848", "#121a42", "#241a4e"], star: "#dfe6ff" })),
      size: SKY,
    },
    trail: ["#cfe8ff", "#7f8fd8"],
    night: "brightness(.72) saturate(.95)",
    home: { art: add("home.svg", moon({ name: "home", ...HOME, plants: [[62, 200, 0.85]], litter: 7, spots: [] }, "")), size: HOME.size, places: HOME.places },
    terrains: TERRAINS.map((terrain) => ({
      art: add(`${terrain.name}.svg`, moon(terrain, "")),
      size: terrain.size,
      ...spots(terrain),
      lands: Object.fromEntries(Object.keys(LANDS).filter(Boolean).map((land) => [land, { art: add(`${terrain.name}-${land}.svg`, moon(terrain, land)) }])),
    })),
    pieces: Object.fromEntries(Object.entries(PIECES).map(([name, { art, night, ...rest }]) => [name, {
      art: add(`${name}.svg`, art), ...(night && { night: add(`${name}-night.svg`, night) }), ...rest,
    }])),
  };
  files.set("skin.json", `${JSON.stringify(spec, null, 2).replace(/\[\s+(-?[\d.]+),\s+(-?[\d.]+)\s+\]/g, "[$1, $2]")}\n`);
  return files;
}

const check = process.argv.includes("--check");
const changed = [...draw()].filter(([name, body]) => !existsSync(join(DIR, name)) || readFileSync(join(DIR, name), "utf8") !== body);
if (!check) {
  mkdirSync(DIR, { recursive: true });
  for (const [name, body] of changed) writeFileSync(join(DIR, name), body);
}
console.log(changed.length ? `${changed.length} ${check ? "diferentes" : "gravados"}: ${changed.map(([name]) => name).join(", ")}` : "tudo em dia");
if (check && changed.length) process.exitCode = 1;
