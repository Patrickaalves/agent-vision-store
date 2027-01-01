// O corpo do mascote Tartaruga, que já veio com o agent-vision. Os campos são os de `Body`, em `app/src/components/companion/mascots.tsx`, no
// agent-vision (`fontes/mascote.mjs`).
const ACCENT = "#D9544A";

export default {
  id: "turtle",
  back:
    '<ellipse cx="32" cy="64" rx="24" ry="17" fill="#3F9A45"/>'
    + '<ellipse cx="32" cy="63" rx="20.5" ry="14" fill="#5DB65A"/>'
    + '<path d="M24 74V80M40 74V80" stroke="#A5D86E" stroke-width="9" stroke-linecap="round"/>',
  front:
    '<rect x="19.5" y="50" width="25" height="27" rx="11" fill="#F0DDA6"/>'
    + '<path d="M20.5 62H43.5M22 69.5H42" stroke="#CDB478" stroke-width="1.8" stroke-linecap="round"/>'
    + '<ellipse cx="32" cy="34.5" rx="23" ry="21" fill="#A5D86E"/>'
    + '<path d="M10.5 27C13 17.5 21.5 11.5 32 11.5S51 17.5 53.5 27C40 21.5 24 21.5 10.5 27Z" fill="#8DC85A"/>'
    + `<path d="M9.7 28.5C24 21.5 40 21.5 54.3 28.5L53.6 23.5C40 16.5 24 16.5 10.4 23.5Z" fill="${ACCENT}"/>`
    + `<path d="M53 25L62.5 20.5L60 26L63 31Z" fill="${ACCENT}" stroke="${ACCENT}" stroke-width="2" stroke-linejoin="round"/>`
    + '<circle cx="15.5" cy="43" r="2.7" fill="#F28B82" opacity=".7"/>'
    + '<circle cx="48.5" cy="43" r="2.7" fill="#F28B82" opacity=".7"/>',
  eyes: [[22.5,36],[41.5,36]],
  mouth: [32,45],
  shoulders: [[19,61],[45,61]],
  limb: {"color":"#8DC85A","width":7,"hand":"#A5D86E"},
};
