import { CITIES } from "./cities.js";
import { adjustForContrast, blendHex, isDarkHex } from "./colour.js";

const TALLEST = 120;
const GROUND = 8;
const LEAST_GAP = 8;

export const isSkyline = (frame) => Object.hasOwn(CITIES, frame);

function measure(frame, W) {
  const { landmarks } = CITIES[frame];
  const taken = landmarks.reduce((sum, landmark) => sum + landmark.width, 0);
  const scale = Math.min(1, W / (taken + LEAST_GAP * (landmarks.length + 1)));
  return { scale, gap: (W / scale - taken) / (landmarks.length + 1), height: Math.round(TALLEST * scale) + GROUND };
}

export const skylineHeight = (frame, W) => (isSkyline(frame) ? measure(frame, W).height : 0);

const round = (n) => +n.toFixed(3);

export function renderSkyline(r, p, W, H) {
  if (!isSkyline(r.frame)) return "";
  const { landmarks, row, distance } = CITIES[r.frame];
  const { scale, gap } = measure(r.frame, W);
  const sky = r.wallColor;
  const main = adjustForContrast(r.trimColor, sky, 1.8);
  const paint = {
    main: `fill="${main}"`,
    accent: `fill="${r.accentColor}"`,
    link: `fill="${r.linkColor}"`,
    light: `fill="${isDarkHex(sky) ? blendHex(sky, r.inkColor, 0.86) : r.nodeSurface}" fill-rule="evenodd"`,
    gap: `fill="${sky}"`,
    line: `fill="none" stroke="${main}" stroke-width="1.2"`,
    accentLine: `fill="none" stroke="${r.accentColor}" stroke-width="1.5"`,
    linkLine: `fill="none" stroke="${r.linkColor}" stroke-width="1.3"`,
    seam: `fill="none" stroke="${sky}" stroke-width="0.8" stroke-opacity="0.7"`,
  };
  const wide = W / scale;
  const tiles = Math.max(1, Math.round(wide / row.width));
  const tile = row.path.replace(/z$/, "");
  const fit = distance ? Math.min(1, wide / distance.width) : 1;
  const far = distance && [
    `<g transform="translate(${round((wide - distance.width * fit) / 2 + (distance.shift || 0) * fit)} 0) scale(${round(fit)})">`,
    `<path d="${distance.path}" fill="${blendHex(sky, main, 0.2)}"/>`,
    distance.snow ? `<path d="${distance.snow}" fill="${blendHex(sky, r.inkColor, 0.5)}"/>` : "",
    distance.battlements ? `<path d="${distance.battlements}" fill="none" stroke="${blendHex(sky, main, 0.34)}" stroke-width="3" stroke-dasharray="3 2"/>` : "",
    "</g>",
  ].join("");
  let x = gap;
  const drawn = landmarks.map((landmark) => {
    const shapes = Object.entries(landmark).filter(([part]) => paint[part]).map(([part, path]) => `<path d="${path}" ${paint[part]}/>`);
    const placed = `<g transform="translate(${round(x)} 0)">${shapes.join("")}</g>`;
    x += landmark.width + gap;
    return placed;
  });
  return `<g id="${p}-skyline" data-layer="skyline"><g transform="translate(0 ${H - GROUND}) scale(${round(scale)})">${far || ""}`
    + `<path transform="scale(${round(wide / (tiles * row.width))} 1)" d="M0 0v${-row.height}${tile.repeat(tiles)}V0z" fill="${blendHex(sky, main, 0.4)}"/>`
    + `${drawn.join("")}</g><rect y="${H - GROUND}" width="${W}" height="${GROUND}" fill="${main}"/></g>`;
}
