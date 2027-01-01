// The illustrated header (90 px, by day and by night) and the icons.
import { disc, line, parquet, place, rect, sceneSvg, shadow, shape, times } from "./scene-kit.js";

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

// The model of the house on its blueprint. `types`: up to four kinds of devices, each with its symbol wired to the
// house, in colour while one of its links is active.
const SYMBOLS = {
  light: ["#e0862a", "#ffb13c", () => shape("M11 4.4A5 5 0 0 1 13.6 13.6V15.4H8.4V13.6A5 5 0 0 1 11 4.4Z", "#") +
    rect(8.8, 16.2, 4.4, 1.6, "#", 0.6)],
  sensor: ["#0e7490", "#4fd3f0", () => disc(11, 11, 2.2, "#") + line("M7.4 7.4A5 5 0 0 0 7.4 14.6M14.6 7.4A5 5 0 0 1 14.6 14.6M5 5A8.4 8.4 0 0 0 5 17M17 5A8.4 8.4 0 0 1 17 17", "#", 1.5)],
  switch: ["#1e9e58", "#35d07f", () => shape("M12.6 3.8L6.6 12H10.4L9.2 18.4L15.6 9.6H11.8Z", "#")],
  lock: ["#6d4c8c", "#c79bea", () => rect(6.4, 10, 9.2, 7.4, "#", 1.4) + line("M8.2 10V7.8A2.8 2.8 0 0 1 13.8 7.8V10", "#", 1.5)],
  automation: ["#3f63b8", "#8fb0ff", () => rect(5.6, 7.6, 10.8, 8.6, "#", 2) + line("M11 7.6V4.6M3.8 11v2.4M18.2 11v2.4", "#", 1.4) +
    disc(8.8, 11.6, 1.2, "#ffffff") + disc(13.2, 11.6, 1.2, "#ffffff")],
  climate: ["#c9463a", "#ff8f80", () => rect(9.4, 4, 3.2, 9.4, "#", 1.6) + disc(11, 15, 3, "#")],
  device: ["#5a6b7b", "#b9c7d4", () => rect(5, 5.6, 12, 8, "#", 1.2) + line("M8 16.6H14M11 13.6V16.6", "#", 1.4)],
};
// The dots of the styles run along these wires (keyframes wire0 to wire3).
const WIRES = ["M377 34V43H396V54", "M409 34V49H414V60", "M441 34V46H436V60", "M473 34V50H454V66"];
const ENDS = [[396, 54], [414, 60], [436, 60], [454, 66]];

const drawTwin = ({ night, types }) => {
  const bricks = (x, y, w, h, l) => { let d = ""; for (let r = 0; r * 4 < h; r++) { d += `M${x} ${y + r * 4}H${x + w}`; for (let i = r % 2 ? 4 : 0; i < w; i += 8) d += `M${x + i} ${y + r * 4}v4`; } return line(d, l, 0.45); };
  const cut = (() => {
  const room = (x, y, w, h, a, b) => rect(x, y, w, h, a) + times(Math.floor(w / 5), (i) => rect(x + i * 5 + 2, y, 1, h, b)) +
    rect(x, y + h - 2.2, w, 2.2, "#a87948");
  const lamp = (x, y) => line(`M${x} ${y}v4`, "#4a525c", 0.7) + shape(`M${x - 4} ${y + 8}L${x - 2} ${y + 4}H${x + 2}L${x + 4} ${y + 8}Z`, "#e0862a");
  return shadow(0, 0, 50, 0.3) + shape("M-52-42L0-72L52-42H44L0-66L-44-42Z", "#a5523a") + shape("M-44-42L0-66L44-42Z", "#ead9bc") +
    line("M-26-52H26M-12-60V-42M12-60V-42", "#b98a58", 1.4) + rect(26, -66, 7, 15, "#c07a55") + bricks(26, -66, 7, 15, "#9c5c3c") +
    rect(-45, -43, 90, 43, "#d9c6a4") + room(-42, -41, 41, 19, "#cfe0ea", "#c0d5e2") + room(2, -41, 40, 19, "#f0d9df", "#e8ccd4") +
    room(-42, -20, 41, 20, "#f3e6c4", "#ebdbb2") + room(2, -20, 40, 20, "#d5e6cf", "#c8ddc0") +
    lamp(-22, -41) + lamp(22, -41) + lamp(-22, -20) + lamp(30, -20) + rect(-40, -30, 18, 6, "#6f8fb0", 1) + rect(-40, -33, 5, 4, "#ffffff", 1) +
      rect(-41, -33, 1.4, 9.4, "#7a5638") + rect(-14, -37, 10, 13, "#a8713f") + line("M-9-37v13", "#7a5638", 0.6) +
      rect(7, -30, 11, 6.2, "#a8713f", 0.6) + rect(9, -36, 7.6, 5.4, "#2b3a45", 0.6) + rect(33, -38, 6, 14.2, "#8e5aa6") +
      rect(28, -38, 2, 14, "#c9a2d8") + rect(-39, -8, 20, 6, "#a33e4c", 2) + rect(-40, -11, 4, 9, "#8a303d", 1.4) +
      rect(-22, -11, 4, 9, "#8a303d", 1.4) + rect(-12, -15, 9, 6, "#2b3a45", 0.6) + rect(-12, -8, 9, 6, "#a8713f") +
      rect(5, -11, 21, 9, "#f4f6f7") + line("M12-11V-2M19-11V-2M5-9H26", "#b6c0c7", 0.6) + rect(31, -16, 9, 14, "#e9edf0", 0.8) +
      line("M31-10h9M33-14v2.4M33-8v3", "#8f9aa3", 0.7) + line("M-45-21H45M0.5-42V0", "#b79b70", 2.4);
})();
  const symbols = types
    .map(([type, active], i) => {
      const [day, dark, icon] = SYMBOLS[type];
      const colour = active ? (night ? dark : day) : night ? "#6f7d8b" : "#93a1ad";
      const [x, y] = ENDS[i];
      const tile = rect(0.8, 1.2, 22, 22, "#1b2430", 5, 'opacity=".22"') + rect(0, 0, 22, 22, night ? "#25323c" : "#ffffff", 5) +
        rect(0.5, 0.5, 21, 21, colour, 4.6, `fill-opacity=".16" stroke="${colour}" stroke-width="1.2"`);
      return line(WIRES[i], colour, 1.5, active ? "" : 'stroke-dasharray="2.4 2.4"') + (active ? times(3, (k) => disc(0, 0, 2, colour, `class="data on${i} d${k}"`)) : "") + place(366 + i * 32, 12, tile +
        icon().replaceAll('"#"', `"${colour}"`)) + disc(x, y, 2.6, "#ffffff") + disc(x, y, 1.9, colour);
    })
    .join("");
  return {
    sky: ["#e6f1f7", "#d5e6f0"],
    back: line(times(53, (i) => `M${i * 10} 0V82`) + times(9, (i) => `M0 ${i * 10 + 1}H520`), "#b4d1e2", 0.4) +
      line(times(11, (i) => `M${i * 50} 0V82`) + "M0 31H520M0 81H520", "#8fbad3", 0.6) + line("M360 71H490M360 68v6M490 68v6", "#4f93b8", 0.7),
    front: place(425, 82, cut, 0.72),
    ground: parquet(),
    glow: symbols + (night ? shape("M404.6 58.3h5.8l3.6 7.6h-13Z", "#ffe6a0", 'opacity=".6"') + shape("M442 73.3h5.8l3 7.6h-12Z", "#ffe6a0", 'opacity=".6"') : ""),
    indoors: true,
  };
};

export const twinScene = (state) => sceneSvg(drawTwin, state);
