// 90 px illustrated banner scenes (day/night, 3 layouts) and SVG icon paths.

export const DT_ICONS = {
  hub: "M19.5 17C19.37 17 19.24 17 19.11 17.04L17.5 13.79C17.95 13.34 18.25 12.71 18.25 12C18.25 10.62 17.13 9.5 15.75 9.5C15.62 9.5 15.5 9.5 15.36 9.54L13.73 6.29C14.21 5.84 14.5 5.21 14.5 4.5C14.5 3.12 13.38 2 12 2S9.5 3.12 9.5 4.5C9.5 5.21 9.79 5.84 10.26 6.29L8.64 9.54C8.5 9.5 8.38 9.5 8.25 9.5C6.87 9.5 5.75 10.62 5.75 12C5.75 12.71 6.05 13.34 6.5 13.79L4.89 17.04C4.76 17 4.63 17 4.5 17C3.12 17 2 18.12 2 19.5C2 20.88 3.12 22 4.5 22S7 20.88 7 19.5C7 18.8 6.71 18.16 6.24 17.71L7.86 14.46C8 14.5 8.12 14.5 8.25 14.5C8.38 14.5 8.5 14.5 8.64 14.46L10.27 17.71C9.8 18.16 9.5 18.8 9.5 19.5C9.5 20.88 10.62 22 12 22S14.5 20.88 14.5 19.5C14.5 18.12 13.38 17 12 17C11.87 17 11.74 17 11.61 17.04L10 13.79C10.46 13.34 10.75 12.71 10.75 12S10.46 10.66 10 10.21L11.61 6.96C11.74 7 11.87 7 12 7S12.26 7 12.39 6.96L14 10.21C13.55 10.66 13.25 11.3 13.25 12C13.25 13.38 14.37 14.5 15.75 14.5C15.88 14.5 16 14.5 16.14 14.46L17.77 17.71C17.3 18.16 17 18.8 17 19.5C17 20.88 18.12 22 19.5 22S22 20.88 22 19.5C22 18.12 20.88 17 19.5 17Z",
  expand: "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",
  collapse: "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",
};

export const svgPath = (d, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

export function zoomButton(open, t) {
  const label = t(open ? "zoom_out" : "zoom_in");
  return `<button class="zoom" type="button" title="${label}" aria-label="${label}" aria-expanded="${open}">${svgPath(open ? DT_ICONS.collapse : DT_ICONS.expand)}</button>`;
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

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <defs><linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBot}"/></linearGradient></defs>
    <rect width="520" height="90" fill="url(#${uid}-sky)"/>
    <g transform="translate(0,8)">${motif}</g>
    <rect y="82" width="520" height="8" fill="${ground}"/>
    <path d="M0 85.5 H520 M40 82 V85.5 M130 82 V85.5 M220 82 V85.5 M310 82 V85.5 M400 82 V85.5 M490 82 V85.5 M85 85.5 V90 M175 85.5 V90 M265 85.5 V90 M355 85.5 V90 M445 85.5 V90" stroke="rgba(0,0,0,0.18)" stroke-width=".7" fill="none"/>
    <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.22)"/>
  </svg>`;
}
