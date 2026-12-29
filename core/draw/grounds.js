import { blendHex } from "./colour.js";
import { f, rect } from "./signs.js";

const evenly = (length, size) => {
  const count = Math.max(1, Math.round(length / size));
  return Array.from({ length: count }, (_, i) => ({ at: (length * i) / count, size: length / count, i }));
};
export const CORNERS = { zone: 10, market: 10, garden: 10, bridge: 2 };

const plain = ({ x, y, w, h }, look, more) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${more} ${look}/>`;
const lines = (d, color, width, more = "") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"${more}/>`;

export function mosaic(r, box, look) {
  const { x, y, w } = box;
  const bits = evenly(w, 5);
  const row = (dy, colours) => colours.map((color, turn) => `<path d="${bits.filter(({ i }) => i % colours.length === turn).map(({ at, size }) => `M${f(x + at + 0.5)} ${f(y + dy)}h${f(size - 1)}v3.4h${f(1 - size)}z`).join("")}" fill="${color}"/>`).join("");
  const soft = blendHex(r.wallColor, r.inkColor, 0.42);
  return plain(box, look, `stroke="${r.glassBorderColor}" stroke-width="1"`) + rect(x, y - 9, w, 9, r.wallColor) + row(-8.6, [r.linkColor, soft]) + row(-4.2, [soft, r.trimColor]);
}

export function garden(r, box, look) {
  const { x, y, w, h } = box;
  const hedge = (size, tall, from) => {
    const bushes = evenly(w - 20, size).map((one) => `a${f(one.size / 2)} ${tall} 0 0 1 ${f(one.size)} 0`).join("");
    return `M${f(x + 10)} ${f(y + h)}a10 10 0 0 1 -10 -10v${f(-from)}h10${bushes}h10v${f(from)}a10 10 0 0 1 -10 10Z`;
  };
  const [back, front] = [0.34, 0.62].map((share) => blendHex(r.glassColor, r.glassBorderColor, share));
  return plain(box, look, `rx="${CORNERS.garden}" stroke="${r.wallColor}" stroke-width="2.5"`) + `<path d="${hedge(22, 5, 0)}" fill="${back}"/><path d="${hedge(14, 3.6, -5)}" fill="${front}"/>`;
}

export function stoneGate(r, box, look) {
  const { x, y, w, h } = box;
  const [line, middle] = [r.glassBorderColor, x + w / 2];
  const rays = [-60, -30, 0, 30, 60].map((turn) => (turn * Math.PI) / 180).map((turn) => `M${f(middle + 5 * Math.sin(turn))} ${f(y - 5 * Math.cos(turn) * 0.62)}L${f(middle + 20 * Math.sin(turn))} ${f(y - 9 * Math.cos(turn))}`).join("");
  return plain(box, look, `stroke="${line}" stroke-width="1.4"`) + lines(`M${f(x + 3.5)} ${f(y + h)}V${f(y + 3.5)}H${f(x + w - 3.5)}V${f(y + h)}`, line, 0.7)
    + `<path d="M${f(middle - 24)} ${f(y)}A28 16 0 0 1 ${f(middle + 24)} ${f(y)}Z" fill="${blendHex(r.wallColor, r.glassColor, r.glassOpacity)}" stroke="${line}" stroke-width="1.2"/>${lines(rays, line, 0.8)}`
    + rect(x - 3, y - 1.6, w + 6, 3.2, line);
}

export function scaffold(r, box, look) {
  const { x, y, w, h } = box;
  const [cane, joint] = [r.glassBorderColor, blendHex(r.glassBorderColor, "#000000", 0.45)];
  const across = [y, y + h].map((at) => `M${f(x - 8)} ${f(at)}H${f(x + w + 8)}`).join("");
  const down = [x, x + w].map((at) => `M${f(at)} ${f(y - 8)}V${f(y + h + 5)}`).join("");
  const knots = [y, y + h].flatMap((at) => evenly(w, 34).slice(1).map((one) => `M${f(x + one.at)} ${f(at - 2)}v4`)).join("") + [x, x + w].flatMap((at) => evenly(h, 34).slice(1).map((one) => `M${f(at - 2)} ${f(y + one.at)}h4`)).join("");
  const ties = [x, x + w].flatMap((cx) => [y, y + h].map((cy) => `M${f(cx - 3)} ${f(cy - 3)}l6 6m0 -6l-6 6`)).join("");
  return plain(box, look, "") + lines(down, cane, 3.4, ' stroke-linecap="round"') + lines(across, cane, 3.4, ' stroke-linecap="round"') + lines(knots, joint, 1.1) + lines(ties, r.inkColor, 1.3);
}

export function palaceWall(r, box, look) {
  const { x, y, w } = box;
  const tiles = evenly(w + 8, 7).map(({ size }) => `a${f(size / 2)} 2.6 0 0 1 ${f(-size)} 0`).join("");
  return plain(box, look, `stroke="${r.glassBorderColor}" stroke-width="1.2"`) + rect(x - 0.6, y - 5, w + 1.2, 6, r.glassBorderColor)
    + `<path d="M${f(x - 1)} ${f(y - 9.6)}H${f(x + w + 1)}L${f(x + w + 4)} ${f(y - 5.6)}${tiles}Z" fill="${r.trimColor}" stroke="${r.inkColor}" stroke-width="0.7" stroke-linejoin="round"/>`;
}

export function rug(r, box, look) {
  const { x, y, w, h } = box;
  const line = r.glassBorderColor;
  const fringe = evenly(h - 4, 5).map(({ at, size }) => `M${f(x)} ${f(y + 2 + at + size / 2)}h-5M${f(x + w)} ${f(y + 2 + at + size / 2)}h5`).join("");
  const peaks = evenly(w - 8, 12);
  const row = (tall, wanted) => peaks.filter(({ i }) => i % 2 === wanted).map(({ at, size }) => `M${f(x + 4 + at)} ${f(y + h - 2.6)}l${f(size / 2)} ${-tall}l${f(size / 2)} ${tall}z`).join("");
  return lines(fringe, line, 1.1) + plain(box, look, `stroke="${line}" stroke-width="1.6"`)
    + `<path d="${row(6.4, 0)}" fill="${line}"/><path d="${row(6.4, 1)}" fill="${r.trimColor}"/>` + lines(`M${f(x + 4)} ${f(y + h - 2.6)}H${f(x + w - 4)}`, line, 0.8);
}

export function harbourBridge(r, box, look) {
  const { x, y, w } = box;
  const [line, from, to] = [r.glassBorderColor, x + 12, x + w - 12];
  const span = to - from;
  const topAt = (share, rise) => y - 1 - rise * 4 * share * (1 - share);
  const arch = (rise) => `M${f(from)} ${f(y - 1)}Q${f(from + span / 2)} ${f(y - 1 - rise * 2)} ${f(to)} ${f(y - 1)}`;
  const bays = evenly(span, 13);
  const web = bays.map(({ i }) => {
    const [a, b] = [i / bays.length, (i + 1) / bays.length];
    const flip = i < bays.length / 2;
    return `M${f(from + span * a)} ${f(topAt(a, flip ? 5.6 : 9))}L${f(from + span * b)} ${f(topAt(b, flip ? 9 : 5.6))}`;
  }).join("");
  const hangers = bays.slice(1).map(({ at, i }) => `M${f(from + at)} ${f(topAt(i / bays.length, 5.6))}V${f(y)}`).join("");
  const pylons = [x + 4, x + w - 12].map((at) => rect(at, y - 7, 8, 8, blendHex(r.wallColor, line, 0.45))).join("");
  return plain(box, look, `rx="${CORNERS.bridge}" stroke="${r.wallColor}" stroke-width="2.5"`) + pylons + lines(arch(9), line, 1.3) + lines(arch(5.6), line, 0.9) + lines(web, line, 0.6) + lines(hangers, line, 0.6) + rect(x, y - 1, w, 2.4, line);
}

export function arcade(r, box, look) {
  const { x, y, w, h } = box;
  const [brick, joint] = [r.glassBorderColor, blendHex(r.glassBorderColor, r.wallColor, 0.5)];
  const bays = evenly(w - 4, 27);
  const arches = bays.map(({ at, size }) => `M${f(x + 4 + at)} ${f(y + 1)}V${f(y - 1)}A${f((size - 4) / 2)} 6.2 0 0 1 ${f(x + at + size)} ${f(y - 1)}V${f(y + 1)}Z`).join("");
  const keys = bays.map(({ at, size }) => `M${f(x + 2 + at + size / 2 - 1.5)} ${f(y - 9)}h3l-0.7 3h-1.6z`).join("");
  const courses = [x - 2, x + w - 2].flatMap((left) => evenly(h, 5).slice(1).map(({ at }) => `M${f(left)} ${f(y + at)}h4`)).join("");
  return plain(box, look, "") + rect(x - 2, y - 9, w + 4, 10, brick) + `<path d="${arches}" fill="${blendHex(r.wallColor, r.glassColor, r.glassOpacity)}"/><path d="${keys}" fill="${blendHex(r.glassBorderColor, "#ffffff", 0.7)}"/>`
    + rect(x - 2, y, 4, h, brick) + rect(x + w - 2, y, 4, h, brick) + lines(courses, joint, 0.8) + rect(x - 4, y + h - 1, w + 8, 2.4, brick);
}
