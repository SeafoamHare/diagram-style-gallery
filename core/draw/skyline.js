import { CITIES } from "./cities.js";
import { blendHex, clamp, isDarkHex } from "./colour.js";

const TALLEST = 120;
const GROUND = 8;
const LEAST_GAP = 8;
const ICONS = {
  "skyline-london": [3, 5], "skyline-new-york": [3, 6], "skyline-tokyo": [3, 5], "skyline-paris": [2, 4], "skyline-singapore": [2, 4],
  "skyline-shanghai": [3, 7], "skyline-hong-kong": [1, 5], "skyline-beijing": [2, 4], "skyline-dubai": [1, 3], "skyline-sydney": [3, 4], "skyline-taipei": [3, 5],
};
const INSIDE = {
  line: { side: 20, below: 20 }, heavy: { side: 20, below: 20 }, double: { side: 25, below: 25 }, corners: { side: 20, below: 20 },
  coordinates: { side: 34, below: 34 }, bezel: { side: 14, below: 14 }, tactile: { side: 0, below: 21 },
};

const round = (n) => +n.toFixed(3);
export const isSkyline = (wallTexture) => Object.hasOwn(CITIES, wallTexture);
export const roomIn = (frame) => INSIDE[frame] ?? { side: 0, below: 0 };

function measure(r, width) {
  const { landmarks } = CITIES[r.wallTexture];
  const taken = landmarks.reduce((sum, landmark) => sum + landmark.width, 0);
  const scale = Math.min(1, width / (taken + LEAST_GAP * (landmarks.length + 1)));
  return { scale, gap: (width / scale - taken) / (landmarks.length + 1), height: Math.round(TALLEST * scale) + GROUND };
}

export const skylineHeight = (r, width) => (isSkyline(r.wallTexture) ? measure(r, width).height : 0);

function coloursOf(r) {
  const sky = r.wallColor;
  const strength = clamp(Number(r.wallIntensity) || 0.12, 0.02, 0.35);
  const main = blendHex(sky, r.inkColor, 0.12 + strength * 1.6);
  const vivid = Math.min(1, 0.35 + strength * 2.5);
  return {
    sky, main,
    accent: blendHex(sky, r.accentColor, vivid),
    link: blendHex(sky, r.linkColor, vivid),
    light: isDarkHex(sky) ? blendHex(sky, r.inkColor, vivid) : r.nodeSurface,
    snow: isDarkHex(sky) ? blendHex(sky, r.inkColor, 0.5) : blendHex(sky, "#ffffff", 0.7),
  };
}

function drawLandmark(landmark, { sky, main, accent, link, light }) {
  const paint = {
    main: `fill="${main}"`,
    accent: `fill="${accent}"`,
    link: `fill="${link}"`,
    light: `fill="${light}" fill-rule="evenodd"`,
    gap: `fill="${sky}"`,
    line: `fill="none" stroke="${main}" stroke-width="1.2"`,
    accentLine: `fill="none" stroke="${accent}" stroke-width="1.5"`,
    linkLine: `fill="none" stroke="${link}" stroke-width="1.3"`,
    seam: `fill="none" stroke="${sky}" stroke-width="0.8" stroke-opacity="0.7"`,
  };
  return Object.entries(landmark).filter(([part]) => paint[part]).map(([part, path]) => `<path d="${path}" ${paint[part]}/>`).join("");
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {string} p
 * @param {{ x: number, bottom: number, width: number }} place
 * @returns {string}
 */
export function renderSkyline(r, p, { x, bottom, width }) {
  if (!isSkyline(r.wallTexture)) return "";
  const { landmarks, row, distance } = CITIES[r.wallTexture];
  const { scale, gap } = measure(r, width);
  const colours = coloursOf(r);
  const { sky, main } = colours;
  const wide = width / scale;
  const tiles = Math.max(1, Math.round(wide / row.width));
  const tile = row.path.replace(/z$/, "");
  const fit = distance ? Math.min(1, wide / distance.width) : 1;
  const far = distance ? [
    `<g transform="translate(${round((wide - distance.width * fit) / 2 + (distance.shift || 0) * fit)} 0) scale(${round(fit)})">`,
    `<path d="${distance.path}" fill="${blendHex(sky, main, 0.2)}"/>`,
    distance.snow ? `<path d="${distance.snow}" fill="${colours.snow}"/>` : "",
    distance.battlements ? `<path d="${distance.battlements}" fill="none" stroke="${blendHex(sky, main, 0.34)}" stroke-width="3" stroke-dasharray="3 2"/>` : "",
    "</g>",
  ].join("") : "";
  let at = gap;
  const drawn = landmarks.map((landmark) => {
    const placed = `<g transform="translate(${round(at)} 0)">${drawLandmark(landmark, colours)}</g>`;
    at += landmark.width + gap;
    return placed;
  });
  return `<g id="${p}-skyline" data-layer="wall" style="cursor:pointer"><g transform="translate(${x} ${bottom - GROUND}) scale(${round(scale)})">${far}`
    + `<path transform="scale(${round(wide / (tiles * row.width))} 1)" d="M0 0v${-row.height}${tile.repeat(tiles)}V0z" fill="${blendHex(sky, main, 0.4)}"/>`
    + `${drawn.join("")}</g><rect x="${x}" y="${bottom - GROUND}" width="${width}" height="${GROUND}" fill="${main}"/></g>`;
}

/**
 * @param {import("../types.d.ts").Recipe} recipe
 * @param {string} wallTexture
 * @returns {string}
 */
export function skylineIcon(recipe, wallTexture) {
  const landmarks = CITIES[wallTexture].landmarks.slice(...ICONS[wallTexture]);
  const colours = coloursOf({ ...recipe, wallIntensity: 0.28 });
  let at = LEAST_GAP;
  const drawn = landmarks.map((landmark) => {
    const placed = `<g transform="translate(${at} 0)">${drawLandmark(landmark, colours)}</g>`;
    at += landmark.width + LEAST_GAP;
    return placed;
  });
  return `<svg viewBox="0 -124 ${at} 124" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${drawn.join("")}</svg>`;
}
