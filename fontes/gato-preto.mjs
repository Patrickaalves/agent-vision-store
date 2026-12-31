// O corpo do Gato preto, no desenho de 64 de largura com os pés em y = 84. Os campos são os de `Body`, em
// `app/src/components/companion/mascots.tsx`, no agent-vision, mais o `css` do rosto (`fontes/mascote.mjs`).
const FUR = "#2A2D3B";
const LIGHT = "#3E4358";
// O contorno claro separa o pelo do fundo no tema escuro.
const RIM = "#69718F";
const TAIL = "M22 77C8 80-2 70-.5 57C.5 49.500 7.500 49 7.500 54.500";
const LEGS = "M26 74V80M38 74V80";
const FEET = "M23.500 81.500H28M36 81.500H40.500";
const BODY = '<rect x="19" y="49" width="26" height="30" rx="11.500"/>';
const HEAD = '<path d="M10.500 34C8 24 7.500 15 9.500 9.500C10.200 7.700 12 7.500 13.400 8.700L28 18.500H36L50.600 8.700C52 7.500 53.800 7.700 54.500 9.500C56.500 15 56 24 53.500 34Z"/><ellipse cx="32" cy="36" rx="23.500" ry="20"/>';

export default {
  id: "black-cat",
  back:
    `<g class="av-companion-tail" fill="none" stroke-linecap="round"><path d="${TAIL}" stroke="${RIM}" stroke-width="8"/><path d="${TAIL}" stroke="${FUR}" stroke-width="5.800"/></g>`
    + `<g fill="none" stroke-linecap="round"><path d="${LEGS}" stroke="${RIM}" stroke-width="9.600"/><path d="${FEET}" stroke="${RIM}" stroke-width="7"/><path d="${LEGS}" stroke="${FUR}" stroke-width="7.400"/><path d="${FEET}" stroke="${LIGHT}" stroke-width="4.800"/></g>`,
  front:
    `<g fill="${FUR}" stroke="${RIM}" stroke-width="2.200" stroke-linejoin="round">${BODY}</g>`
    + `<path d="M28 66l4 3 4-3M28.500 71l3.500 2.600 3.500-2.600" fill="none" stroke="${LIGHT}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<g fill="${FUR}" stroke="${RIM}" stroke-width="2.200" stroke-linejoin="round">${HEAD}</g><g fill="${FUR}">${HEAD}</g>`
    + '<path d="M13 23C12 18.500 12 15 12.700 13L21.500 19Z" fill="#8C6FC4"/><path d="M51 23C52 18.500 52 15 51.300 13L42.500 19Z" fill="#8C6FC4"/>'
    + `<path d="M17 24C21 19.500 26 18 32 18C38 18 43 19.500 47 24C42 22.500 37 22 32 22C27 22 22 22.500 17 24Z" fill="${LIGHT}"/>`
    + `<ellipse cx="32" cy="46.500" rx="9.500" ry="6.500" fill="${LIGHT}"/>`
    + `<path d="M15 43L4.500 40.500M15 47L5.500 49M49 43L59.500 40.500M49 47L58.500 49" stroke="#A9B1CB" stroke-width="1.500" stroke-linecap="round"/>`
    + '<path d="M29.800 41H34.200L32 43.800Z" fill="#E58AA5" stroke="#E58AA5" stroke-linejoin="round"/>'
    + '<path d="M21 56Q32 61.500 43 56" fill="none" stroke="#8C6FC4" stroke-width="4.200" stroke-linecap="round"/>'
    + '<path d="M33.500 58.500A4.600 4.600 0 1 0 36.600 65.200A4.900 4.900 0 0 1 33.500 58.500Z" fill="#FFD25E" stroke="#FFD25E" stroke-linejoin="round"/>',
  eyes: [[21.5, 33], [42.5, 33]],
  mouth: [32, 47.8],
  shoulders: [[21.5, 62], [42.5, 62]],
  limb: { color: LIGHT, width: 6.5, hand: "#565D78" },
  // Íris âmbar com a pupila escura; de olho fechado, o traço é âmbar também.
  css: `.av-companion-face { color: #FFC94A; }
.av-companion-face > g:nth-child(-n+2) > circle[fill="currentColor"] { fill: #14161F; stroke: #FFC94A; stroke-width: 3.2; }
.av-companion-face > g:nth-child(3) { color: #F1E9F2; stroke: #F1E9F2; }`,
};
