import { blendHex, isDarkHex } from "./colour.js";
import { bevelledPath, roundedPath } from "./line.js";

const f = (n) => +n.toFixed(1);
const straight = (points) => bevelledPath(points, 0);
const curved = (radius) => (points) => roundedPath(points, radius);
const draw = (d, width, color, more = "") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${f(width)}" stroke-linejoin="round"${more}/>`;
const legsOf = (points) => points.slice(1).map(([x, y], i) => {
  const [ax, ay] = points[i];
  const length = Math.hypot(x - ax, y - ay);
  const [ux, uy] = length ? [(x - ax) / length, (y - ay) / length] : [0, 0];
  return { length, at: (along, side = 0) => [ax + ux * along - uy * side, ay + uy * along + ux * side] };
});
const spot = ([x, y]) => `${f(x)} ${f(y)}`;

function wavyPath(points, tall) {
  const legs = legsOf(points);
  return legs.map(({ length, at }, i) => {
    const from = i ? Math.min(8, length / 2, legs[i - 1].length / 2) : 0;
    const to = length - (i < legs.length - 1 ? Math.min(8, length / 2, legs[i + 1].length / 2) : 0);
    const start = i ? `Q${spot(at(0))} ${spot(at(from))}` : `M${spot(at(0))}`;
    const half = (to - from) / Math.max(1, Math.round((to - from) / 7));
    if (to - from < 9) return `${start}L${spot(at(to))}`;
    return start + Array.from({ length: Math.round((to - from) / half) }, (_, k) => `Q${spot(at(from + half * (k + 0.5), k % 2 ? -tall * 2 : tall * 2))} ${spot(at(from + half * (k + 1)))}`).join("");
  }).join("");
}

function leavesOn(points, long) {
  let side = 1;
  return legsOf(points).map(({ length, at }) => {
    const leaves = [];
    for (let along = 9; along + long + 5 < length; along += 15) {
      side = -side;
      const [stem, tip] = [at(along), at(along + long * 0.85, side * long * 0.8)];
      leaves.push(`M${spot(stem)}Q${spot(at(along + long * 0.05, side * long * 0.72))} ${spot(tip)}Q${spot(at(along + long * 0.8, side * long * 0.1))} ${spot(stem)}Z`);
    }
    return leaves.join("");
  }).join("");
}

function jointsOn(points, size) {
  const legs = legsOf(points);
  return points.slice(1, -1).filter((_, i) => Math.min(legs[i].length, legs[i + 1].length) > size * 5).map(([x, y]) => `M${f(x)} ${f(y - size)}L${f(x + size)} ${f(y)}L${f(x)} ${f(y + size)}L${f(x - size)} ${f(y)}Z`).join("");
}

function canesOn(points, side, scale) {
  return legsOf(points).map(({ length, at }) => {
    const room = length - 20;
    const count = Math.floor(room / (15 * scale));
    return Array.from({ length: Math.max(0, count) }, (_, i) => 10 + (room * (i + 0.5)) / count).map((along) => `M${spot(at(along, side))}L${spot(at(along, -side))}`).join("");
  }).join("");
}

export const STRANDS = {
  avenue: {
    weight: 2.4, reach: 0.7, path: curved(10),
    draw: ({ d, width, color, kind, r }) => (kind === "dashed" ? draw(d, width * 0.42, color, ' stroke-dasharray="9,6"') : draw(d, width, color) + draw(d, width * 0.38, r.wallColor)),
  },
  vine: {
    weight: 1, head: 4.6, reach: 4, path: curved(12),
    draw: ({ d, points, width, color, kind, scale }) => draw(d, width, color, kind === "dashed" ? ' stroke-dasharray="5,4"' : "") + `<path d="${leavesOn(points, Math.min(8, width * 3.7) * scale)}" fill="${color}"/>`,
  },
  inlay: {
    weight: 0.9, head: 4.2, long: 3.7, reach: 3.1, path: straight,
    draw: ({ d, points, width, color, kind, r }) => draw(d, width, color, kind === "dashed" ? ' stroke-dasharray="7,3,1.5,3"' : "") + `<path d="${jointsOn(points, width * 2.2)}" fill="${r.wallColor}" stroke="${color}" stroke-width="1.2"/>`,
  },
  neon: {
    weight: 1.25, head: 4.4, reach: 2.2, path: curved(10),
    draw: ({ d, width, color, kind }) => {
      const dash = kind === "dashed" ? ' stroke-dasharray="11,6"' : "";
      return draw(d, width * 3.2, color, ` stroke-opacity="0.2"${dash}`) + draw(d, width, color, dash) + draw(d, width * 0.3, blendHex(color, "#ffffff", 0.75), dash);
    },
  },
  lacquer: {
    weight: 2.4, reach: 0.7, path: straight,
    draw: ({ d, width, color, kind, r }) => (kind === "dashed" ? draw(d, width * 0.5, color, ' stroke-dasharray="7,5"') : draw(d, width, color).replace('"round"', '"miter"') + draw(d, width * 0.22, r.trimColor)),
  },
  pearls: {
    weight: 0.6, head: 4.6, reach: 3.9, path: curved(12),
    draw: ({ d, width, color, kind, r }) => {
      const beads = (size, ink) => draw(d, size, ink, ` stroke-linecap="round" stroke-dasharray="0 ${kind === "dashed" ? 18 : 9}" stroke-dashoffset="-5"`);
      const size = 5 * Math.min(1.4, width / 1.2);
      return draw(d, width, color) + beads(size * 1.36, color) + beads(size * 0.92, blendHex(isDarkHex(color) ? "#ffffff" : "#1c1d1f", color, 0.12));
    },
  },
  wave: {
    weight: 1.15, head: 4.8, reach: 2.2, path: (points, scale) => wavyPath(points, 2.2 * scale),
    draw: ({ d, width, color, kind }) => draw(d, width, color, kind === "dashed" ? ' stroke-dasharray="6,4"' : ""),
  },
  bamboo: {
    weight: 1.9, reach: 1.3, path: curved(9),
    draw: ({ d, points, width, color, kind, r, scale }) => (kind === "dashed" ? draw(d, width * 0.62, color, ' stroke-dasharray="10,5"')
      : draw(d, width, color) + draw(d, width * 0.26, blendHex(color, r.wallColor, 0.45)) + draw(canesOn(points, width * 0.92, scale), Math.max(2.4, width * 0.72), color) + draw(canesOn(points, width * 0.92, scale), 1, blendHex(color, r.wallColor, 0.75))),
  },
};
