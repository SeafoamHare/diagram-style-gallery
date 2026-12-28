import { adjustForContrast } from "./colour.js";
import { bevelledPath, piecesOf, roundedPath } from "./line.js";
import { STRANDS } from "./strands.js";

const f = (n) => +n.toFixed(1);
export const isFineLine = (r) => !r.lineStyle || r.lineStyle === "none";

const LINES = {
  metro: { weight: 2.5, path: (points) => bevelledPath(points, 10), dash: "7,5" },
  rail: { weight: 2.8, path: (points) => roundedPath(points, 10), dash: "6,5" },
  iron: { weight: 1, path: (points) => roundedPath(points, 14), dash: "5,4", head: 4.6, long: 2.9 },
  ...STRANDS,
};

const headSize = (r, width) => LINES[r.lineStyle].head ?? width;
export const lineWidth = (r) => r.strokeWeight * LINES[r.lineStyle].weight;

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {{ points: number[][], head?: string, tail?: string }} link
 * @returns {{ x: number, y: number, w: number, h: number }[]}
 */
export function inkOf(r, { points, head, tail }) {
  const isFine = isFineLine(r);
  const half = isFine ? r.strokeWeight / 2 + 0.2 : lineWidth(r) * (LINES[r.lineStyle].reach ?? 0.7);
  const size = isFine ? r.strokeWeight + 0.3 : headSize(r, lineWidth(r));
  const [long, side] = isFine ? [size * 7, size * 3] : [size * (LINES[r.lineStyle].long ?? 2.1), size * 1.25];
  const tip = (before, end) => {
    const [[ax, ay], [x, y]] = [before, end];
    const [bx, by] = [x - Math.sign(x - ax) * long, y - Math.sign(y - ay) * long];
    const [acrossX, acrossY] = [x === ax ? side : 0, y === ay ? side : 0];
    return { x: Math.min(x, bx) - acrossX, y: Math.min(y, by) - acrossY, w: Math.abs(x - bx) + acrossX * 2, h: Math.abs(y - by) + acrossY * 2 };
  };
  const stop = r.strokeWeight * 3.1;
  return [
    ...piecesOf(points).map(({ x, y, w, h }) => ({ x: x - half, y: y - half, w: w + half * 2, h: h + half * 2 })),
    ...(head ? [tip(points[points.length - 2], points[points.length - 1])] : []),
    ...(tail ? [tip(points[1], points[0])] : r.lineStyle === "metro" ? [{ x: points[0][0] - stop, y: points[0][1] - stop, w: stop * 2, h: stop * 2 }] : []),
  ];
}

function endOf(points) {
  const [[ax, ay], [x, y]] = points.slice(-2);
  const length = Math.hypot(x - ax, y - ay) || 1;
  const [ux, uy] = [(x - ax) / length, (y - ay) / length];
  return { length, at: (back, side = 0) => `${f(x - ux * back - uy * side)},${f(y - uy * back + ux * side)}`, point: (back) => [x - ux * back, y - uy * back] };
}

const HEADS = {
  arrow: (end, size, color) => ({ cut: size * 2 - 1, svg: `<polygon points="${end.at(0)} ${end.at(size * 2, size * 1.25)} ${end.at(size * 2, -size * 1.25)}" fill="${color}"/>` }),
  open: (end, size, color) => ({ cut: size * 0.4, svg: `<polyline points="${end.at(size * 1.8, size * 1.2)} ${end.at(size * 0.3)} ${end.at(size * 1.8, -size * 1.2)}" fill="none" stroke="${color}" stroke-width="${f(size * 0.5)}"/>` }),
  x: (end, size, color) => ({ cut: size * 1.9, svg: `<path d="M${end.at(size * 2.4, size * 1.2)}L${end.at(0, -size * 1.2)}M${end.at(size * 2.4, -size * 1.2)}L${end.at(0, size * 1.2)}" fill="none" stroke="${color}" stroke-width="${f(size * 0.5)}"/>` }),
  o: (end, size, color, inside) => {
    const [cx, cy] = end.point(size);
    return { cut: size * 1.8, svg: `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(size * 0.85)}" fill="${inside}" stroke="${color}" stroke-width="${f(size * 0.4)}"/>` };
  },
};
function spearHead(end, size, color) {
  const [cx, cy] = end.point(size * 2.7);
  return { cut: size * 1.6, svg: `<polygon points="${end.at(0)} ${end.at(size * 2.1, size * 0.95)} ${end.at(size * 1.6)} ${end.at(size * 2.1, -size * 0.95)}" fill="${color}"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(size * 0.42)}" fill="${color}"/>` };
}

function doubledHead(end, size, color) {
  const plain = HEADS.arrow(end, size, color);
  return { ...plain, svg: `${plain.svg}<polyline points="${end.at(size * 3.5, size * 1.05)} ${end.at(size * 2.4)} ${end.at(size * 3.5, -size * 1.05)}" fill="none" stroke="${color}" stroke-width="${f(size * 0.3)}"/>` };
}
const OWN_ARROWS = { iron: spearHead, inlay: doubledHead };

function capEnd(points, kind, r, size, color) {
  if (!kind) return { points, svg: "" };
  const end = endOf(points);
  const { cut, svg } = kind === "arrow" && OWN_ARROWS[r.lineStyle] ? OWN_ARROWS[r.lineStyle](end, size, color) : HEADS[kind](end, size, color, r.wallColor);
  return { points: [...points.slice(0, -1), end.point(Math.min(cut, end.length - 0.5))], svg };
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {{ points: number[][], color: string, kind?: string, head?: string, tail?: string, scale?: number }} link
 * @returns {string}
 */
export function renderConnector(r, { points, color, kind = "solid", head = "", tail = "", scale = 1 }) {
  const { path, dash, head: fixedHead, draw } = LINES[r.lineStyle];
  const full = lineWidth(r) * (fixedHead ? 1 : scale);
  const size = headSize(r, full);
  const front = capEnd(points, head, r, size, color);
  const back = capEnd([...front.points].reverse(), tail, r, size, color);
  const middle = [...back.points].reverse();
  const d = path(middle, scale);
  if (draw) return draw({ d, points: middle, width: kind === "thick" ? full * 1.35 : full, color, kind, r, scale }) + front.svg + back.svg;
  const stroke = (width, ink, more = "") => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${f(width)}" stroke-linejoin="round"${more}/>`;
  const line = kind === "dashed" ? stroke(r.lineStyle === "iron" ? full : full * 0.5, color, ` stroke-dasharray="${dash}"`)
    : r.lineStyle === "rail" ? stroke(full, color) + stroke(full - 2.2, r.nodeSurface, ' stroke-dasharray="8,8" stroke-dashoffset="-3"')
    : stroke(kind === "thick" ? full * 1.35 : full, color);
  return line + front.svg + back.svg;
}

export function renderStops(r, links, scale = 1) {
  if (r.lineStyle !== "metro") return "";
  const size = r.strokeWeight * scale;
  return links.filter((link) => !link.tail).map(({ points: [[x, y]] }) =>
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(size * 2.5)}" fill="${r.nodeSurface}" stroke="${r.inkColor}" stroke-width="${f(size * 1.2)}"/>`).join("");
}

function loopsIn(edges, leaving, arriving) {
  const returning = new Set();
  const open = new Map();
  const visit = (id) => {
    open.set(id, true);
    for (const edge of leaving.get(id) || []) {
      if (open.get(edge.to)) returning.add(edge);
      else if (!open.has(edge.to)) visit(edge.to);
    }
    open.set(id, false);
  };
  const ids = edges.map((edge) => edge.from);
  for (const id of [...ids.filter((id) => !arriving.has(id)), ...ids]) if (!open.has(id)) visit(id);
  return returning;
}

export function routeColours(r, edges) {
  if (r.lineStyle !== "metro") return new Map();
  const wheel = [...new Set([r.linkColor, r.accentColor, r.trimColor, r.mutedColor].map((colour) => adjustForContrast(colour, r.wallColor, 3)))];
  const [leaving, arriving] = ["from", "to"].map((end) => {
    const ways = new Map();
    for (const edge of edges) ways.set(edge[end], [...(ways.get(edge[end]) || []), edge]);
    return ways;
  });
  const returning = loopsIn(edges, leaving, arriving);
  const colours = new Map();
  const colourInto = (id) => {
    const ways = (arriving.get(id) || []).filter((edge) => !returning.has(edge));
    return ways.length === 1 ? colourOf(ways[0]) : r.inkColor;
  };
  const colourOf = (edge) => {
    if (!colours.has(edge)) {
      const ways = leaving.get(edge.from);
      const before = colourInto(edge.from);
      const first = Math.max(0, wheel.indexOf(before));
      colours.set(edge, ways.length === 1 ? before : wheel[(first + ways.indexOf(edge)) % wheel.length]);
    }
    return colours.get(edge);
  };
  edges.forEach(colourOf);
  return colours;
}

const elbows = (points) => points.reduce((d, [x, y], i) => {
  if (!i) return `M ${x},${y}`;
  const [px, py] = points[i - 1];
  const next = points[i + 1];
  const along = y === py ? "H" : "V";
  if (!next) return `${d} ${along} ${along === "H" ? x : y}`;
  const [from, to] = [[x - Math.sign(x - px) * 8, y - Math.sign(y - py) * 8], [x + Math.sign(next[0] - x) * 8, y + Math.sign(next[1] - y) * 8]];
  return `${d} ${along} ${along === "H" ? from[0] : from[1]} Q ${x},${y} ${to[0]},${to[1]}`;
}, "");

const HEAD_OF = { "arrow-open": "open" };
export function renderExampleLink(r, p, { points, color, width, dash = "", marker = "arrow" }, scale = 0.8) {
  if (!isFineLine(r)) return renderConnector(r, { points, color, kind: dash ? "dashed" : "solid", head: HEAD_OF[marker] || "arrow", scale });
  const look = `stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""} marker-end="url(#${p}-${marker})"`;
  const [[x1, y1], [x2, y2]] = points;
  return points.length === 2 ? `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${look}/>` : `<path d="${elbows(points)}" fill="none" ${look}/>`;
}
