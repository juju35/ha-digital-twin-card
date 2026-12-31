// 90 px illustrated banner scenes (day/night, 3 layouts) and SVG icon paths.

export const DT_ICONS = {
  hub: "M12 2a3 3 0 0 1 3 3c0 1.3-.84 2.4-2 2.82V11h3.18A3 3 0 1 1 19 15a3 3 0 0 1-2.82-2H13v3.18A3 3 0 1 1 12 22a3 3 0 0 1-1-5.82V13H7.82A3 3 0 1 1 5 9a3 3 0 0 1 2.82 2H11V7.82A3 3 0 0 1 12 2z",
  expand: "M10 4H4v6h2V6h4V4zm10 6V4h-6v2h4v4h2zm-6 10h6v-6h-2v4h-4v2zM4 14v6h6v-2H6v-4H4z",
  collapse: "M8 4v4H4v2h6V4H8zm8 0v6h6V8h-4V4h-2zm-6 10H4v2h4v4h2v-6zm8 0v6h2v-4h4v-2h-6z",
};

export const svgPath = (d, size = 18) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;

export function zoomButton(open, t) {
  const icon = open ? DT_ICONS.collapse : DT_ICONS.expand;
  const label = t(open ? "zoom_out" : "zoom_in");
  return `<button class="zoom" type="button" title="${label}" aria-label="${label}" aria-expanded="${open}">${svgPath(icon, 15)}</button>`;
}

export function twinScene({ layout, night, uid }) {
  const skyTop = night ? "#082032" : "#cffafe";
  const skyBot = night ? "#164e63" : "#a5f3fc";
  const ground = night ? "#0f172a" : "#0891b2";

  let motif = "";
  if (layout === "flows") {
    motif = `
      <path d="M270 36 H470 M270 54 H470" stroke="#0891b2" stroke-width="2" stroke-dasharray="6 5" opacity="0.7"/>
      <circle cx="330" cy="36" r="5" fill="#22c55e"/><circle cx="420" cy="54" r="5" fill="#d97706"/>`;
  } else if (layout === "nodes") {
    motif = `
      <rect x="310" y="24" width="32" height="22" rx="5" fill="#0891b2"/>
      <rect x="370" y="42" width="32" height="22" rx="5" fill="#0e7490"/>
      <rect x="430" y="24" width="32" height="22" rx="5" fill="#0891b2"/>`;
  } else {
    motif = `
      <line x1="330" y1="30" x2="395" y2="54" stroke="#0891b2" stroke-width="2"/>
      <line x1="395" y1="54" x2="455" y2="30" stroke="#0891b2" stroke-width="2"/>
      <circle cx="330" cy="30" r="7" fill="#0e7490"/><circle cx="395" cy="54" r="8" fill="#22c55e"/><circle cx="455" cy="30" r="7" fill="#0e7490"/>`;
  }

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBot}"/></linearGradient></defs>
    <rect width="520" height="90" fill="url(#${uid}-sky)"/>
    <rect y="74" width="520" height="16" fill="${ground}" opacity="0.45"/>
    ${motif}
  </svg>`;
}
