// O corpo do Frajola, o gato preto e branco gordinho e peludo, no desenho de 64 de largura com os pés em y = 84. Os campos são os de `Body`, em
// `app/src/components/companion/mascots.tsx`, no agent-vision, mais o `css` do rosto (`fontes/mascote.mjs`).
const FUR = "#2F3342";
const LIGHT = "#454B61";
const RIM = "#69718F";
const WHITE = "#FBF8F3";
const SHADE = "#DAD6DF";

const n = (value) => +value.toFixed(2);
/** Um contorno fechado de tufos. `points` vai no sentido do relógio; `tuft(i)` dá a altura do tufo e o quanto a ponta cai para a frente. */
const fur = (points, tuft) => `M${points[0].map(n).join(" ")}${points.map(([x, y], i) => {
  const [toX, toY] = points[(i + 1) % points.length];
  const [height, lean] = tuft(i, [(x + toX) / 2, (y + toY) / 2]);
  const [dx, dy] = [toX - x, toY - y];
  const size = Math.hypot(dx, dy);
  const tip = [(x + toX) / 2 + (dy / size) * height + dx * lean, (y + toY) / 2 - (dx / size) * height + dy * lean];
  const soft = (from, to, bow) => [(from[0] + to[0]) / 2 + (dy / size) * bow, (from[1] + to[1]) / 2 - (dx / size) * bow];
  // O lado comprido do tufo é o macio.
  const [first, last] = lean < 0 ? [0.1, 0.6] : [0.6, 0.1];
  return `Q${soft([x, y], tip, height * first).map(n).join(" ")} ${tip.map(n).join(" ")}Q${soft(tip, [toX, toY], height * last).map(n).join(" ")} ${n(toX)} ${n(toY)}`;
}).join("")}Z`;
/** Pontos de uma elipse, a partir do alto e no sentido do relógio. */
const oval = (cx, cy, rx, ry, count) => Array.from({ length: count }, (_, i) => {
  const angle = ((i + 0.5) / count) * Math.PI * 2;
  return [cx + Math.sin(angle) * rx, cy - Math.cos(angle) * ry];
});
/** O pelo cai: a ponta desce dos dois lados do corpo. */
const falling = (cx, height, lean) => (_, [x]) => [height, x > cx ? lean : -lean];

const BODY = `<path d="${fur(oval(32, 64.5, 26, 15.5, 12), falling(32, 3.8, 0.38))}"/>`;
const BIB = fur(oval(32, 65.5, 13.5, 12, 10), falling(32, 3, 0.35));
// A cabeça é lisa no alto, onde ficam as orelhas, e peluda nas bochechas.
const HEAD = `<path d="M8.500 34C7 24 6 15 8 10C8.700 8.200 10.500 8 11.900 9.100L27 18H37L52.100 9.100C53.500 8 55.300 8.200 56 10C58 15 57 24 55.500 34Z"/><path d="${
  fur(oval(32, 36, 25, 19.5, 16), (_, [x, y]) => [y < 24 ? 0 : y < 32 ? 1 : y < 50 ? 5 : 1.5, x > 32 ? 0.4 : -0.4])}"/>`;
const MUZZLE = "M32 20.500C33.500 28 34.500 34 38 38.500C43 39 49 40 51 43L55 45.500L51.500 46.800L53 50.500L48.500 50.300L48 53.300L43.500 52.500Q38 55 32 55Q26 55 20.500 52.500L16 53.300L15.500 50.300L11 50.500L12.500 46.800L9 45.500L13 43C15 40 21 39 26 38.500C29.500 34 30.500 28 32 20.500Z";
// O rabo de espanador: sobe pela esquerda, engorda no meio, e a ponta é branca.
const PLUME = [[16, 80], [6, 80], [-1, 73.5], [-3, 63.5], [1, 53.5], [7, 58], [11, 66], [16, 71]];
const TAIL = fur(PLUME, (i) => (i > 5 ? [0, 0] : i === 3 ? [2.4, 0.42] : [3, i < 3 ? 0.35 : -0.3]));
const TIP = fur([[-3, 63.5], [1, 53.5], [7, 58], [8.7, 61.5], [5.5, 60.5], [2.500, 63], [0, 61.5]], (i) => (i === 0 ? [2.4, 0.42] : i === 1 ? [3, -0.3] : [0, 0]));

export default {
  id: "tuxedo-cat",
  back:
    `<g class="av-companion-tail" stroke-linejoin="round"><path d="${TAIL}" fill="${FUR}" stroke="${RIM}" stroke-width="2.200"/><path d="${TAIL}" fill="${FUR}"/><path d="${TIP}" fill="${WHITE}"/></g>`,
  front:
    `<g fill="${FUR}" stroke="${RIM}" stroke-width="2.200" stroke-linejoin="round">${BODY}</g><g fill="${FUR}">${BODY}</g>`
    + `<path d="${BIB}" fill="${WHITE}"/>`
    + `<path d="M25 70l2 2.500 2-2.500M35 70l2 2.500 2-2.500M29.500 74.500l2.500 2.600 2.500-2.600" fill="none" stroke="${SHADE}" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<g stroke-linecap="round"><path d="M18 81H25M39 81H46" stroke="${RIM}" stroke-width="7.800"/><path d="M18 81H25M39 81H46" stroke="${WHITE}" stroke-width="5.800"/></g>`
    + `<g fill="${FUR}" stroke="${RIM}" stroke-width="2.200" stroke-linejoin="round">${HEAD}</g><g fill="${FUR}">${HEAD}</g>`
    + '<path d="M11 22.500C10.300 17.500 10.500 15.500 11.200 13.500L20.500 18.500Z" fill="#F4A7B9"/><path d="M53 22.500C53.700 17.500 53.500 15.500 52.800 13.500L43.500 18.500Z" fill="#F4A7B9"/>'
    // A mancha do rosto: sobe em ponta pela testa e abre em tufos nas bochechas.
    + `<path d="${MUZZLE}" fill="${WHITE}" stroke="${WHITE}" stroke-linejoin="round"/>`
    + '<ellipse cx="15.500" cy="46" rx="3.600" ry="2.500" fill="#F28CA5" opacity=".75"/><ellipse cx="48.500" cy="46" rx="3.600" ry="2.500" fill="#F28CA5" opacity=".75"/>'
    + `<path d="M10 43.500L-.5 41.500M10 48L.5 50.500M54 43.500L64.500 41.500M54 48L63.500 50.500" stroke="#9AA2BD" stroke-width="1.500" stroke-linecap="round"/>`
    + '<path d="M29.300 41H34.700L32 44.300Z" fill="#E8708D" stroke="#E8708D" stroke-linejoin="round"/>'
    + '<path d="M32 60L22.500 55.500V64.500ZM32 60L41.500 55.500V64.500Z" fill="#D9483B" stroke="#D9483B" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="60" r="2.800" fill="#A93227"/>',
  eyes: [[20, 32.5], [44, 32.5]],
  mouth: [32, 48.8],
  shoulders: [[11, 62], [53, 62]],
  limb: { color: LIGHT, width: 7.5, hand: WHITE },
  // Íris verde com a pupila escura; a boca fica na mancha branca, e segue escura.
  css: `.av-companion-face { color: #A9DB7C; }
.av-companion-face > g:nth-child(-n+2) > circle[fill="currentColor"] { fill: #14161F; stroke: #A9DB7C; stroke-width: 3.2; }
.av-companion-face > g:nth-child(3) { color: #1d2130; stroke: #1d2130; }`,
};
