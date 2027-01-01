// O corpo do mascote Abelha, que já veio com o agent-vision. Os campos são os de `Body`, em `app/src/components/companion/mascots.tsx`, no
// agent-vision (`fontes/mascote.mjs`).
const ACCENT = "#6474F0";

export default {
  id: "bee",
  back:
    '<ellipse cx="8" cy="54" rx="13" ry="9" transform="rotate(28 8 54)" fill="#F2F7FF" stroke="#A9B7CE" stroke-width="1.8"/>'
    + '<ellipse cx="56" cy="54" rx="13" ry="9" transform="rotate(-28 56 54)" fill="#F2F7FF" stroke="#A9B7CE" stroke-width="1.8"/>'
    + '<path d="M27 75V81M37 75V81" stroke="#3A3C4E" stroke-width="5" stroke-linecap="round"/>',
  front:
    '<path d="M26 15C25.5 9.5 23 6 19 5M38 15C38.5 9.5 41 6 45 5" fill="none" stroke="#3A3C4E" stroke-width="2.6" stroke-linecap="round"/>'
    + '<circle cx="18" cy="4.8" r="3" fill="#3A3C4E"/>'
    + '<circle cx="46" cy="4.8" r="3" fill="#3A3C4E"/>'
    + '<ellipse cx="32" cy="64" rx="15.5" ry="14.5" fill="#F5C043"/>'
    + '<path d="M17.3 62.5C25 65.5 39 65.5 46.7 62.5C47 64.5 46.9 66.5 46.4 68.3C38 71 26 71 17.6 68.3C17.1 66.5 17 64.5 17.3 62.5ZM20 72.3C27.5 74.3 36.5 74.3 44 72.3C42 75.3 39 77.3 36 78.2H28C25 77.3 22 75.3 20 72.3Z" fill="#3A3C4E"/>'
    + '<ellipse cx="32" cy="34" rx="22" ry="20.5" fill="#F5C043"/>'
    + '<path d="M15.5 25C17.5 20.5 20.5 18 24.5 16.5" fill="none" stroke="#FFF0B8" stroke-width="3" stroke-linecap="round"/>'
    + '<circle cx="16.5" cy="41" r="2.7" fill="#E8833A" opacity=".6"/>'
    + '<circle cx="47.5" cy="41" r="2.7" fill="#E8833A" opacity=".6"/>'
    + `<path d="M32 56.5L24 52.5V60.5ZM32 56.5L40 52.5V60.5Z" fill="${ACCENT}" stroke="${ACCENT}" stroke-width="2" stroke-linejoin="round"/>`,
  eyes: [[23,33.5],[41,33.5]],
  mouth: [32,43.5],
  shoulders: [[19,62],[45,62]],
  limb: {"color":"#3A3C4E","width":4.5,"hand":"#3A3C4E"},
};
