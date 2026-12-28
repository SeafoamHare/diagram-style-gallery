import { blendHex, lampOf, onSolid } from "./colour.js";
import { steppedPath, tileStrip, waves } from "./faces.js";
import { f, rect } from "./signs.js";

function subway(r, { x, w }, words) {
  const h = words.rows * 30 + 34;
  const bullets = [r.accentColor, r.linkColor, r.trimColor].map((color, i) => `<circle cx="${f(x + w - 26 - i * 24)}" cy="${f(20 + (h + 8) / 2)}" r="9" fill="${color}"/>`).join("");
  return {
    height: 20 + h,
    svg: rect(x, 20, w, h, r.nodeSurface, ` stroke="${blendHex(r.nodeSurface, r.inkColor, 0.35)}" stroke-width="1"`) + rect(x + 0.5, 28, w - 1, 2.2, r.inkColor) + bullets + words.at(x + 20, 61, r.inkColor, "start"),
  };
}

function tiled(r, { x, w }, words) {
  const h = words.rows * 30 + 26;
  const look = { ground: r.nodeSurface, line: r.inkColor, bloom: r.accentColor, leaf: r.trimColor };
  const columns = [x + 1, x + w - 21].map((at) => tileStrip({ x: at, y: 22, w: 20, h }, look, true)).join("");
  return { height: 22 + h + 2, svg: rect(x + 1, 22, w - 2, h, r.nodeSurface, ` stroke="${r.inkColor}" stroke-width="1.4"`) + columns + words.at(x + w / 2, 59, r.inkColor) };
}

function marquee(r, { x, w }, words) {
  const h = words.rows * 30 + 28;
  const wide = Math.min(w - 3.6, words.wide + 72);
  const plate = { x: x + (w - wide) / 2, y: 22, w: wide, h };
  const middle = 22 + h / 2;
  const speed = [-7, 0, 7].flatMap((dy, i) => {
    const short = i === 1 ? 0 : 14;
    return [[plate.x - 8, x + short], [plate.x + plate.w + 8, x + w - short]].filter(([a, b]) => Math.abs(a - b) > 26 && (b - a) * (b > w / 2 ? 1 : -1) > 0).map(([a, b]) => `M${f(a)} ${f(middle + dy)}H${f(b)}`);
  }).join("");
  const fan = (cx, way) => [-50, -25, 0, 25, 50].map((turn) => (turn * Math.PI) / 180).map((turn) => `M${f(cx)} ${f(middle)}l${f(way * 13 * Math.cos(turn))} ${f(13 * Math.sin(turn))}`).join("");
  const gold = blendHex(r.accentColor, r.trimColor, 0.9);
  return {
    height: 22 + h + 2,
    svg: `<path d="${speed}" stroke="${r.accentColor}" stroke-width="1.6"/><path d="${steppedPath(plate, 7)}" fill="${r.accentColor}"/><path d="${steppedPath({ x: plate.x + 4, y: 26, w: plate.w - 8, h: h - 8 }, 6)}" fill="none" stroke="${gold}" stroke-width="1.3"/>`
      + `<path d="${fan(plate.x + 9, 1)}${fan(plate.x + plate.w - 9, -1)}" stroke="${gold}" stroke-width="1.2"/>` + words.at(plate.x + plate.w / 2, 60, onSolid(r.accentColor).title),
  };
}

function hanging(r, { x, w }, words) {
  const h = words.rows * 30 + 26;
  const plate = { x: x + 3, y: 30, w: Math.min(w - 6, words.wide + 52), h };
  const rods = [plate.x + 18, plate.x + plate.w - 18].map((at) => `M${f(at)} 0V${plate.y}`).join("");
  const tube = (by, width, color, opacity) => rect(plate.x + by, plate.y + by, plate.w - by * 2, h - by * 2, "none", ` rx="${8 - by}" stroke="${color}" stroke-opacity="${opacity}" stroke-width="${width}"`);
  return {
    height: plate.y + h + 4,
    svg: `<path d="${rods}" stroke="${r.mutedColor}" stroke-width="2.4"/>` + rect(plate.x, plate.y, plate.w, h, r.nodeSurface, ' rx="8"') + tube(0, 7, r.accentColor, 0.22) + tube(0, 2.2, r.accentColor, 1) + tube(5, 1.3, r.linkColor, 0.9)
      + words.at(plate.x + plate.w / 2, 67, r.inkColor),
  };
}

function plaque(r, { x, w }, words) {
  const h = words.rows * 30 + 32;
  const wide = Math.min(w - 12, words.wide + 72);
  const plate = { x: x + (w - wide) / 2, w: wide };
  const hook = (cx, cy, dx, dy) => `M${f(cx)} ${f(cy + dy * 9)}V${f(cy)}H${f(cx + dx * 9)}V${f(cy + dy * 5)}H${f(cx + dx * 4.5)}`;
  const [left, right, top, bottom] = [plate.x + 9, plate.x + plate.w - 9, 33, 24 + h - 9];
  return {
    height: 24 + h + 4,
    svg: rect(plate.x, 24, plate.w, h, r.linkColor, ` stroke="${r.inkColor}" stroke-width="7"`) + rect(plate.x, 24, plate.w, h, "none", ` stroke="${r.trimColor}" stroke-width="4.6"`)
      + `<path d="${hook(left, top, 1, 1)}${hook(right, top, -1, 1)}${hook(left, bottom, 1, -1)}${hook(right, bottom, -1, -1)}" fill="none" stroke="${r.trimColor}" stroke-width="1.3"/>` + words.at(plate.x + plate.w / 2, 63, onSolid(r.linkColor).title),
  };
}

export const BOARDS = {
  subway: { room: 124, draw: subway },
  tiled: { room: 84, draw: tiled, isEven: true },
  marquee: { room: 76, draw: marquee, isEven: true },
  hanging: { room: 58, draw: hanging, isEven: true },
  plaque: { room: 84, draw: plaque, isEven: true },
};
export const FITTED = ["nameplate", "enamel", "marquee", "hanging", "plaque"];

export function starBand(r, x, y, w, h) {
  const count = Math.max(1, Math.round(w / (h * 1.7)));
  const size = w / count;
  const point = (cx, turn, radius) => `${f(cx + radius * Math.cos((turn * Math.PI) / 180))} ${f(y + h / 2 + radius * Math.sin((turn * Math.PI) / 180))}`;
  const star = (cx) => `M${Array.from({ length: 16 }, (_, i) => point(cx, i * 22.5, i % 2 ? h * 0.36 : h * 0.47)).join("L")}Z`;
  const centres = Array.from({ length: count }, (_, i) => x + size * (i + 0.5));
  const links = centres.slice(1).map((cx) => `M${f(cx - size / 2 - 3)} ${f(y + h / 2)}l3 -3l3 3l-3 3Z`).join("");
  return rect(x, y, w, h, r.accentColor) + `<path d="${centres.map(star).join("")}${links}" fill="${r.trimColor}"/><path d="${centres.map((cx) => `M${f(cx)} ${f(y + h / 2)}h0`).join("")}" stroke="${r.accentColor}" stroke-width="${f(h * 0.28)}" stroke-linecap="round"/>`;
}

export function waveLine(r, x, y, w) {
  const { from, crest } = waves({ x, y, w, h: 0 }, 22, 2.6);
  return `<path d="${from}${crest}" fill="none" stroke="${r.linkColor}" stroke-width="2"/>`;
}

export function sailShells(r, right, bottom) {
  const shell = (dx, wide, tall) => `M${f(right - dx)} ${bottom}C${f(right - dx + 1)} ${f(bottom - tall * 0.6)} ${f(right - dx + wide * 0.45)} ${f(bottom - tall)} ${f(right - dx + wide)} ${f(bottom - tall)}C${f(right - dx + wide * 0.8)} ${f(bottom - tall * 0.6)} ${f(right - dx + wide * 0.75)} ${f(bottom - tall * 0.3)} ${f(right - dx + wide * 0.8)} ${bottom}Z`;
  return `<path d="${shell(76, 26, 22)}${shell(56, 34, 33)}${shell(26, 24, 20)}" fill="${r.nodeSurface}" stroke="${r.inkColor}" stroke-width="1.5" stroke-linejoin="round"/>` + rect(right - 78, bottom, 78, 3, r.accentColor);
}

export function lanternString(r, x, y, w) {
  const swags = Math.max(2, Math.round(w / 190));
  const [wide, each] = [w / swags, 4];
  const cord = `M${f(x)} ${y}${`q${f(wide / 2)} 11 ${f(wide)} 0`.repeat(swags)}`;
  const lamps = Array.from({ length: swags * each }, (_, i) => {
    const share = ((i % each) + 0.5) / each;
    return { cx: x + wide * (Math.floor(i / each) + share), top: y + 22 * share * (1 - share), color: i % 2 ? lampOf(r) : r.accentColor };
  });
  const lamp = ({ cx, top, color }) => {
    const line = blendHex(color, "#000000", 0.32);
    return `<circle cx="${f(cx)}" cy="${f(top + 9)}" r="12" fill="${color}" fill-opacity="0.16"/><path d="M${f(cx)} ${f(top)}v4M${f(cx)} ${f(top + 15)}v5.4" stroke="${color}" stroke-width="1.2"/>`
      + `<ellipse cx="${f(cx)}" cy="${f(top + 9.2)}" rx="7.4" ry="6" fill="${color}"/><path d="M${f(cx)} ${f(top + 3.4)}v11.6M${f(cx - 1)} ${f(top + 3.4)}q-5.4 5.8 0 11.6M${f(cx + 1)} ${f(top + 3.4)}q5.4 5.8 0 11.6" fill="none" stroke="${line}" stroke-width="0.7"/>`
      + rect(cx - 3, top + 2.4, 6, 1.8, line) + rect(cx - 3, top + 14.2, 6, 1.8, line);
  };
  return `<path d="${cord}" fill="none" stroke="${r.mutedColor}" stroke-width="1.2"/>${lamps.map(lamp).join("")}`;
}
