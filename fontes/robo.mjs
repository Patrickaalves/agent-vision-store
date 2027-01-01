// O corpo do mascote Robô, que já veio com o agent-vision. Os campos são os de `Body`, em `app/src/components/companion/mascots.tsx`, no
// agent-vision (`fontes/mascote.mjs`).
const ACCENT = "#6f8cff";

export default {
  id: "robot",
  back:
    '<path d="M26 74V80M38 74V80" stroke="#7E8AA3" stroke-width="5.5" stroke-linecap="round"/>'
    + '<path d="M22.5 82H28M36 82H41.5" stroke="#5F6A83" stroke-width="4.6" stroke-linecap="round"/>',
  front:
    '<rect x="18.5" y="55" width="27" height="21" rx="8" fill="#A3AEC4"/>'
    + `<circle cx="32" cy="66.5" r="4" fill="${ACCENT}"/>`
    + '<path d="M32 15V9" stroke="#7E8AA3" stroke-width="3.5" stroke-linecap="round"/>'
    + `<circle cx="32" cy="6" r="4.7" fill="${ACCENT}"/>`
    + '<rect x="4" y="26" width="9" height="14" rx="4" fill="#7E8AA3"/>'
    + '<rect x="51" y="26" width="9" height="14" rx="4" fill="#7E8AA3"/>'
    + '<rect x="8.5" y="14" width="47" height="43" rx="14" fill="#C3CBDA"/>'
    + '<path d="M8.5 43C13 49 51 49 55.5 43C55.5 51 49.7 57 42 57H22C14.3 57 8.5 51 8.5 43Z" fill="#A3AEC4"/>'
    + '<rect x="14" y="21" width="36" height="26" rx="10" fill="#1D2130"/>',
  eyes: [[24,32],[40,32]],
  mouth: [32,40],
  shoulders: [[20,63],[44,63]],
  limb: {"color":"#7E8AA3","width":5,"hand":"#C3CBDA"},
  // O rosto é uma tela acesa, que muda de cor quando algo falha.
  css: `.av-companion-face { color: #4fe0c8; }
[data-mood="retry"] .av-companion-face { color: #eebc4a; }
[data-mood="failed"] .av-companion-face { color: #fd7273; }`,
};
