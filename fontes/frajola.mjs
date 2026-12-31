// O corpo do Frajola, o gato preto e branco gordinho, no desenho de 64 de largura com os pés em y = 84. Os campos são os de `Body`, em
// `app/src/components/companion/mascots.tsx`, no agent-vision, mais o `css` do rosto (`fontes/mascote.mjs`).
const FUR = "#2F3342";
const LIGHT = "#454B61";
const RIM = "#69718F";
const WHITE = "#FBF8F3";
const SHADE = "#DAD6DF";
const TAIL = "M14 78C4 80-2.500 73-.5 63";
const BODY = '<path d="M32 46C48 46 60.500 55 60.500 67C60.500 77 50 81.500 32 81.500C14 81.500 3.500 77 3.500 67C3.500 55 16 46 32 46Z"/>';
const HEAD = '<path d="M7 34C5.500 24 6 13.500 8 10C8.700 8.200 10.500 8 11.900 9.100L27 18H37L52.100 9.100C53.500 8 55.300 8.200 56 10C58 13.500 58.500 24 57 34Z"/><path d="M32 15.500C46 15.500 58 24 59 38C59.700 49.500 49 56.500 32 56.500C15 56.500 4.300 49.500 5 38C6 24 18 15.500 32 15.500Z"/>';

export default {
  id: "tuxedo-cat",
  back:
    `<g class="av-companion-tail" fill="none" stroke-linecap="round"><path d="${TAIL}" stroke="${RIM}" stroke-width="10.200"/><path d="${TAIL}" stroke="${FUR}" stroke-width="8"/><path d="M-1 66L-.5 63" stroke="${WHITE}" stroke-width="8"/></g>`,
  front:
    `<g fill="${FUR}" stroke="${RIM}" stroke-width="2.200" stroke-linejoin="round">${BODY}</g>`
    + `<path d="M32 53C40 53 46.500 60 46.500 68.500C46.500 76.500 41 80 32 80C23 80 17.500 76.500 17.500 68.500C17.500 60 24 53 32 53Z" fill="${WHITE}"/>`
    + `<path d="M23.500 73.500Q32 78 40.500 73.500" fill="none" stroke="${SHADE}" stroke-width="2" stroke-linecap="round"/>`
    + `<g stroke-linecap="round"><path d="M18 81H25M39 81H46" stroke="${RIM}" stroke-width="7.800"/><path d="M18 81H25M39 81H46" stroke="${WHITE}" stroke-width="5.800"/></g>`
    + `<g fill="${FUR}" stroke="${RIM}" stroke-width="2.200" stroke-linejoin="round">${HEAD}</g><g fill="${FUR}">${HEAD}</g>`
    + '<path d="M11 22.500C10.300 17.500 10.500 15.500 11.200 13.500L20.500 18.500Z" fill="#F4A7B9"/><path d="M53 22.500C53.700 17.500 53.500 15.500 52.800 13.500L43.500 18.500Z" fill="#F4A7B9"/>'
    // A mancha do rosto: sobe em ponta pela testa e abre nas bochechas.
    + `<path d="M32 20.500C33.500 28 34.500 34 38 38.500C44 39.500 52.500 41 52 47.500C51 53 42 55.500 32 55.500C22 55.500 13 53 12 47.500C11.500 41 20 39.500 26 38.500C29.500 34 30.500 28 32 20.500Z" fill="${WHITE}"/>`
    + '<ellipse cx="15.500" cy="46" rx="3.600" ry="2.500" fill="#F28CA5" opacity=".75"/><ellipse cx="48.500" cy="46" rx="3.600" ry="2.500" fill="#F28CA5" opacity=".75"/>'
    + `<path d="M10 43.500L-.5 41.500M10 48L.5 50.500M54 43.500L64.500 41.500M54 48L63.500 50.500" stroke="#9AA2BD" stroke-width="1.500" stroke-linecap="round"/>`
    + '<path d="M29.300 41H34.700L32 44.300Z" fill="#E8708D" stroke="#E8708D" stroke-linejoin="round"/>'
    + '<path d="M32 60L22.500 55.500V64.500ZM32 60L41.500 55.500V64.500Z" fill="#D9483B" stroke="#D9483B" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="60" r="2.800" fill="#A93227"/>',
  eyes: [[20, 32.5], [44, 32.5]],
  mouth: [32, 48.8],
  shoulders: [[11, 62], [53, 62]],
  limb: { color: LIGHT, width: 7.5, hand: WHITE },
  // Íris amarela com a pupila escura; a boca fica na mancha branca, e segue escura.
  css: `.av-companion-face { color: #FFD84A; }
.av-companion-face > g:nth-child(-n+2) > circle[fill="currentColor"] { fill: #14161F; stroke: #FFD84A; stroke-width: 3.2; }
.av-companion-face > g:nth-child(3) { color: #1d2130; stroke: #1d2130; }`,
};
