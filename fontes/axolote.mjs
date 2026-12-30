// O corpo do Axolote, no desenho de 64 de largura com os pés em y = 84. Os campos são os de `Body`, em
// `app/src/components/companion/mascots.tsx`, no agent-vision.
const gill = (side, [x, y], [tx, ty], color) => {
  const px = (value) => (side < 0 ? value : 64 - value);
  const plume = [0.35, 0.6, 0.85].map((at) => {
    const [cx, cy] = [x + (tx - x) * at, y + (ty - y) * at];
    return `M${px(cx)} ${cy}l${-side * -4} ${-5}M${px(cx)} ${cy}l${side * 5} ${2}`;
  }).join("");
  return `<path d="M${px(x)} ${y}Q${px((x + tx) / 2 + 1)} ${(y + ty) / 2 - 3} ${px(tx)} ${ty}" stroke="${color}" stroke-width="5.4" stroke-linecap="round" fill="none"/><path d="${plume}" stroke="${color}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
};
const gills = [[[12, 23], [1, 12]], [[9, 30], [-5, 24]], [[11, 38], [-3, 41]]];

export default {
  id: "axolotl",
  back:
    '<g class="av-companion-tail"><path d="M24 78C10 86-6 78-8 60C-2 55 4 60 7 64C11 68 18 66 24 64Z" fill="#E9849B"/><path d="M22 74C12 79 1 74-3 63C3 63 5 69 10 71C14 72 19 71 22 70Z" fill="#F7A9B9"/></g>'
    + '<path d="M26 74V80M38 74V80" stroke="#F093A8" stroke-width="8" stroke-linecap="round"/><path d="M23 81.5H28M36 81.5H41" stroke="#E9849B" stroke-width="5" stroke-linecap="round"/>'
    + gills.map(([from, to]) => gill(-1, from, to, "#D9486E") + gill(1, from, to, "#D9486E")).join(""),
  front:
    '<rect x="19" y="50" width="26" height="28" rx="12" fill="#F7A9B9"/><ellipse cx="32" cy="68" rx="8" ry="8.5" fill="#FFE6EB"/>'
    + '<path d="M32 13C47 13 57 21 58 33C59 45 48 54 32 54C16 54 5 45 6 33C7 21 17 13 32 13Z" fill="#F7A9B9"/>'
    + '<path d="M32 13C47 13 57 21 58 33C58.6 40 55 46 49 49.6C53 42 51 27 38 21C28 17 17 19 11 23C15 16.500 23 13 32 13Z" fill="#FBC0CC"/>'
    + '<ellipse cx="13.500" cy="40" rx="4" ry="2.800" fill="#EE7391" opacity=".75"/><ellipse cx="50.500" cy="40" rx="4" ry="2.800" fill="#EE7391" opacity=".75"/>'
    + '<circle cx="26" cy="19.500" r="1.500" fill="#E9849B"/><circle cx="31" cy="17.500" r="1.100" fill="#E9849B"/><circle cx="37" cy="19" r="1.500" fill="#E9849B"/>'
    + '<path d="M19 54.500Q32 60.500 45 54.500" fill="none" stroke="#2F9FB5" stroke-width="5" stroke-linecap="round"/><path d="M42 57L45 66" stroke="#2F9FB5" stroke-width="5" stroke-linecap="round"/>',
  eyes: [[20, 33], [44, 33]],
  mouth: [32, 41],
  shoulders: [[21, 62], [43, 62]],
  limb: { color: "#F093A8", width: 6.5, hand: "#FBC0CC" },
};
