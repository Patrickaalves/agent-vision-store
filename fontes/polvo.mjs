// O corpo do mascote Polvo, que já veio com o agent-vision. Os campos são os de `Body`, em `app/src/components/companion/mascots.tsx`, no
// agent-vision (`fontes/mascote.mjs`).
const ACCENT = "#3FA7C4";

export default {
  id: "octopus",
  back:
    '<path d="M21 56C21 70 19 78 11 79M43 56C43 70 45 78 53 79" fill="none" stroke="#7453C0" stroke-width="7.5" stroke-linecap="round"/>'
    + '<path d="M28 57C28 70 28 80 22 80.5M36 57C36 70 36 80 42 80.5" fill="none" stroke="#8E6BD8" stroke-width="7.5" stroke-linecap="round"/>',
  front:
    '<path d="M10 33C10 20 19.5 10 32 10C44.5 10 54 20 54 33C54 40 51 44 49.5 48C48 54 41 58 32 58C23 58 16 54 14.5 48C13 44 10 40 10 33Z" fill="#8E6BD8"/>'
    + '<path d="M17 26C19 20 23 16.6 28 15.5" fill="none" stroke="#B9A2F2" stroke-width="3" stroke-linecap="round"/>'
    + '<circle cx="42" cy="18.5" r="2.3" fill="#7453C0"/>'
    + '<circle cx="47" cy="24.5" r="1.6" fill="#7453C0"/>'
    + '<circle cx="23" cy="35" r="7" fill="#fff"/>'
    + '<circle cx="41" cy="35" r="7" fill="#fff"/>'
    + '<circle cx="16.5" cy="44" r="2.7" fill="#F28CA5" opacity=".8"/>'
    + '<circle cx="47.5" cy="44" r="2.7" fill="#F28CA5" opacity=".8"/>'
    + `<path d="M32 58L23 53.5V63.5ZM32 58L41 53.5V63.5Z" fill="${ACCENT}" stroke="${ACCENT}" stroke-width="2" stroke-linejoin="round"/>`
    + '<circle cx="32" cy="58.5" r="2.6" fill="#fff"/>',
  eyes: [[23,35],[41,35]],
  mouth: [32,46],
  shoulders: [[17,55],[47,55]],
  limb: {"color":"#8E6BD8","width":7.5},
};
