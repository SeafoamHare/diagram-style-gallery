import { blendHex, contrastRatio, isDarkHex } from "./colour.js";
import { f, rect } from "./signs.js";

const inside = ({ x, y, w, h }, by) => ({ x: x + by, y: y + by, w: w - by * 2, h: h - by * 2 });
const rounded = (box, by, rx, more) => {
  const { x, y, w, h } = inside(box, by);
  return rect(x, y, w, h, "none", ` rx="${f(Math.max(0, rx - by))}" ${more}`);
};
const evenly = (length, size) => {
  const count = Math.max(1, Math.round(length / size));
  return Array.from({ length: count + 1 }, (_, i) => (length * i) / count);
};
const cells = (length, size) => evenly(length, size).slice(0, -1).map((at, i, all) => ({ at, size: length / all.length, i }));

export function steppedPath({ x, y, w, h }, step) {
  const s = f(step);
  return `M${f(x + step)} ${f(y)}H${f(x + w - step)}v${s}h${s}V${f(y + h - step)}h${-s}v${s}H${f(x + step)}v${-s}h${-s}V${f(y + step)}h${s}Z`;
}

export function tileStrip({ x, y, w, h }, { ground, line, bloom, leaf }, alongY = false) {
  const size = alongY ? w : h;
  const at = (one) => (alongY ? [x, y + one.at, w, one.size] : [x + one.at, y, one.size, h]);
  const all = cells(alongY ? h : w, size);
  const shape = (draw, turns = [0, 1]) => all.filter((one) => turns.includes(one.i % 2)).map((one) => draw(...at(one))).join("");
  const lozenge = (share) => (a, b, c, d) => `M${f(a + c / 2)} ${f(b + d * share)}L${f(a + c * (1 - share))} ${f(b + d / 2)}L${f(a + c / 2)} ${f(b + d * (1 - share))}L${f(a + c * share)} ${f(b + d / 2)}Z`;
  const corners = (a, b, c, d) => {
    const [p, q] = [c * 0.32, d * 0.32];
    return `M${f(a)} ${f(b)}h${f(p)}L${f(a)} ${f(b + q)}ZM${f(a + c)} ${f(b)}v${f(q)}L${f(a + c - p)} ${f(b)}ZM${f(a)} ${f(b + d)}v${f(-q)}L${f(a + p)} ${f(b + d)}ZM${f(a + c)} ${f(b + d)}h${f(-p)}L${f(a + c)} ${f(b + d - q)}Z`;
  };
  return rect(x, y, w, h, ground)
    + `<path d="${shape(corners)}" fill="${leaf}"/><path d="${shape(lozenge(0.12), [0])}" fill="${bloom}"/><path d="${shape(lozenge(0.12), [1])}" fill="${leaf}"/>`
    + `<path d="${shape(lozenge(0.36))}" fill="${ground}"/>`
    + rect(x, y, w, h, "none", ` stroke="${line}" stroke-width="0.7"`);
}

export function checkers({ x, y, w, h }, ink) {
  const all = cells(w, h / 2);
  return `<path d="${all.map(({ at, size, i }) => `M${f(x + at)} ${f(y + (i % 2 ? h / 2 : 0))}h${f(size)}v${f(h / 2)}h${f(-size)}z`).join("")}" fill="${ink}"/>`;
}

export function lattice({ x, y, w, h }, line, width = 0.8) {
  const crossed = cells(h, w).map(({ at, size }) => {
    const [top, middle, bottom] = [y + at, y + at + size / 2, y + at + size].map(f);
    return `M${f(x)} ${top}L${f(x + w)} ${bottom}M${f(x + w)} ${top}L${f(x)} ${bottom}M${f(x + w / 2)} ${top}L${f(x + w)} ${middle}L${f(x + w / 2)} ${bottom}L${f(x)} ${middle}Z`;
  }).join("");
  return `<path d="${crossed}" fill="none" stroke="${line}" stroke-width="${width}"/>` + rect(x, y, w, h, "none", ` stroke="${line}" stroke-width="${width}"`);
}

export function eaves({ x, y, w }, thick, { tile, edge }) {
  const out = 5;
  const drops = cells(w - 6, 7);
  const low = f(y + thick * 0.55);
  const roof = `M${f(x - out - 1.5)} ${f(y - 3.4)}Q${f(x - out + 2)} ${f(y - 1.6)} ${f(x + 3)} ${f(y - 1.8)}H${f(x + w - 3)}Q${f(x + w + out - 2)} ${f(y - 1.6)} ${f(x + w + out + 1.5)} ${f(y - 3.4)}`
    + `Q${f(x + w + out)} ${low} ${f(x + w - 3)} ${low}${drops.map(({ size }) => `a${f(size / 2)} ${f(thick * 0.5)} 0 0 1 ${f(-size)} 0`).join("")}Q${f(x - out)} ${low} ${f(x - out - 1.5)} ${f(y - 3.4)}Z`;
  const ribs = drops.slice(1).map(({ at }) => `M${f(x + 3 + at)} ${f(y - 1.4)}V${low}`).join("");
  return `<path d="${roof}" fill="${tile}" stroke="${edge}" stroke-width="0.9" stroke-linejoin="round"/><path d="${ribs}" stroke="${edge}" stroke-opacity="0.55" stroke-width="0.7"/>`;
}

const studs = (xs, ys, fill) => `<path d="${xs.flatMap((x) => ys.map((y) => `M${f(x)} ${f(y)}h0`)).join("")}" stroke="${fill}" stroke-width="3.4" stroke-linecap="round"/>`;

export function waves({ x, y, w, h }, long, tall) {
  const all = cells(w, long);
  return { from: `M${f(x)} ${f(y + tall)}`, crest: all.map(({ size }) => `q${f(size * 0.25)} ${f(-tall * 2)} ${f(size * 0.5)} 0t${f(size * 0.5)} 0`).join(""), bottom: y + h };
}

function surfBand(box, thick, rx, fill) {
  const inset = 1;
  const round = Math.max(0, Math.min(rx, box.h / 2) - inset);
  const { x, y, w, h } = inside(box, inset);
  const top = y + h - thick;
  const bite = thick < round ? round - Math.sqrt(round * round - (round - thick) ** 2) : 0;
  const { from, crest } = waves({ x: x + bite, y: top - 1.8, w: w - bite * 2, h: thick }, 15, 1.8);
  const corner = Math.min(round, thick);
  return `<path d="${from}${crest}${thick < round ? "" : `V${f(y + h - round)}`}A${f(round)} ${f(round)} 0 0 1 ${f(x + w - round)} ${f(y + h)}H${f(x + round)}A${f(round)} ${f(round)} 0 0 1 ${f(x + bite)} ${f(thick < round ? top : y + h - corner)}Z" fill="${fill}"/>`;
}

const CUP_LID = 5;
const cupLean = ({ h }) => Math.min(4, h * 0.05);

function cupPath(box) {
  const { x, y, w, h } = box;
  const [lean, round] = [cupLean(box), Math.min(12, h * 0.2)];
  const side = lean * (1 - round / h);
  return `M${f(x)} ${f(y + 0.7)}H${f(x + w)}L${f(x + w - side)} ${f(y + h - round)}Q${f(x + w - lean)} ${f(y + h)} ${f(x + w - lean - round)} ${f(y + h)}H${f(x + lean + round)}Q${f(x + lean)} ${f(y + h)} ${f(x + side)} ${f(y + h - round)}Z`;
}

function milkTea(box, { milk, pearl, shine, lid, line, straw, isTight, tag }) {
  const { x, y, w, h } = box;
  const [lean, round] = [cupLean(box), Math.min(12, h * 0.2)];
  const size = isTight ? 1.9 : tag ? 2.4 : 3.1;
  const shallow = isTight || tag;
  const thick = isTight ? 3 : CUP_LID;
  const drips = cells(w - 3, 26).map(({ size: long, i }) => {
    const deep = [6, 3.4, 7.2, 4.6][i % 4];
    return `c${f(-long * 0.22)} 0 ${f(-long * 0.28)} ${deep} ${f(-long * 0.5)} ${deep}s${f(-long * 0.28)} ${-deep} ${f(-long * 0.5)} ${-deep}`;
  }).join("");
  const from = x + lean + round * 0.75;
  const row = cells(w - (from - x) * 2, size * 2.7).map(({ at, size: step, i }) => [from + at + step / 2, y + h - size - 1.8 - [0, 0.7, 0.2, 1][i % 4], i]);
  const edge = Math.max(2, Math.floor(row.length * (isTight ? 0.12 : 0.2)));
  const base = shallow ? row.filter(([, , i]) => i < edge || i >= row.length - edge) : row;
  const heap = [...base, ...base.filter(([, , i]) => (shallow ? i < edge - 1 && !(i % 2) || i >= row.length - edge && i < row.length - 1 && (row.length - i) % 2 === 0 : i % 5 === 1 && i < row.length - 1)).map(([cx, cy, i]) => [cx + size * 1.35, cy - size * 1.75, i])];
  const dots = (dx, dy) => heap.map(([cx, cy]) => `M${f(cx + dx)} ${f(cy + dy)}h0`).join("");
  const mouth = x + w - 19;
  const poke = `M${f(mouth)} ${f(y + 1)}L${f(mouth + 3.4)} ${f(y - 8)}`;
  return (shallow ? "" : `<path d="M${f(x + w - 1.5)} ${f(y + thick - 1)}${drips}Z" fill="${milk}"/>`)
    + `<path d="${dots(0, 0)}" stroke="${pearl}" stroke-width="${f(size * 2)}" stroke-linecap="round"/><path d="${dots(-size * 0.35, -size * 0.35)}" stroke="${shine}" stroke-opacity="0.55" stroke-width="${f(size * 0.55)}" stroke-linecap="round"/>`
    + (isTight ? "" : `<path d="${poke}" stroke="${line}" stroke-width="5.6"/><path d="${poke}" stroke="${straw}" stroke-width="3.8"/>`)
    + rect(x - 3, y - 0.4, w + 6, thick, lid, ` rx="${f(thick * 0.4)}" stroke="${line}" stroke-width="0.8"`);
}

const liftOver = ({ h }, isTight, tag) => (isTight ? 3 : tag && h < 90 ? 8 : 5);
const halo = (color, width) => `stroke="${color}" stroke-opacity="0.2" stroke-width="${width}"`;

export const FACES = {
  "subway-sign": {
    corner: 6,
    edge: (r) => blendHex(r.nodeSurface, r.inkColor, 0.42),
    trim: (box, { ink, isHero, isTight }) => (isHero
      ? { svg: checkers({ x: box.x + 1.2, y: box.y + box.h - (isTight ? 5.4 : 8.2), w: box.w - 2.4, h: isTight ? 4 : 6.8 }, ink), lift: isTight ? 3 : 4 }
      : { svg: rect(box.x + 0.8, box.y + (isTight ? 1.8 : 4), box.w - 1.6, 1.5, ink), lift: isTight ? 0 : -1 }),
    rim: (r, { ink, isHero }) => (isHero ? ink : r.accentColor),
  },
  peranakan: {
    corner: 4,
    trim: (box, { r, isHero, isTight, tag }) => {
      const thick = isTight ? 5 : 9;
      const ground = isHero ? blendHex(r.accentColor, r.nodeSurface, 0.86) : r.nodeSurface;
      const strip = { x: box.x + 0.8, y: box.y + box.h - thick - 0.8, w: box.w - 1.6, h: thick };
      return { svg: tileStrip(strip, { ground, line: r.inkColor, bloom: r.accentColor, leaf: r.trimColor }), lift: liftOver(box, isTight, tag) };
    },
    rim: (r) => r.trimColor,
  },
  stepped: {
    outline: (box) => steppedPath(box, 4),
    trim: (box, { r, ink, isHero, isTight }) => ({
      svg: `<path d="${steppedPath(inside(box, 3), 4)}" fill="none" stroke="${isHero ? ink : r.trimColor}" stroke-width="0.9"/>`
        + (isHero && !isTight ? `<path d="M${f(box.x + box.w / 2 - 9)} ${f(box.y + box.h)}l9 -6l9 6Z" fill="${ink}"/>` : ""),
      lift: 0,
    }),
    rim: (r, { ink, isHero }) => (isHero ? ink : r.trimColor),
    pill: (box, { r, rx }) => rounded(box, 3, rx, `stroke="${r.trimColor}" stroke-width="0.9"`),
  },
  "neon-sign": {
    edge: (r, isHero) => (isHero ? r.accentColor : r.linkColor),
    trim: (box, { stroke, rx, isHero }) => ({
      svg: rounded(box, 0, rx, halo(stroke, 6)) + rounded(box, 3.2, rx, `stroke="${stroke}" stroke-opacity="${isHero ? 0.95 : 0.4}" stroke-width="${isHero ? 1.3 : 0.7}"`),
      lift: 0,
    }),
    pill: (box, { stroke, rx }) => rounded(box, 0, rx, halo(stroke, 6)),
    rim: (_, { stroke }) => stroke,
  },
  "palace-gate": {
    corner: 0,
    trim: (box, { r, isHero, isTight, tag }) => {
      const thick = isTight ? 4 : tag ? 6 : 8;
      const roof = eaves(box, thick, { tile: r.trimColor, edge: r.inkColor });
      const rows = evenly(box.h - thick - 14, 9).map((at) => box.y + thick + 7 + at);
      const [left, right] = [[box.x + 7], [box.x + box.w - 7]];
      return { svg: roof + (isHero ? studs(tag ? right : [...left, ...right], rows, r.trimColor) : ""), lift: isTight ? -1 : -3 };
    },
    rim: (r) => r.trimColor,
  },
  lattice: {
    corner: 6,
    trim: (box, { r, ink, isHero }) => {
      const line = isHero ? ink : r.trimColor;
      const side = { y: box.y + 3, w: 6, h: box.h - 6 };
      return { svg: `<g${isHero ? ' stroke-opacity="0.8"' : ""}>${lattice({ ...side, x: box.x + 1 }, line)}${lattice({ ...side, x: box.x + box.w - 7 }, line)}</g>`, lift: 0 };
    },
    rim: (r, { ink, isHero }) => (isHero ? ink : r.trimColor),
  },
  surf: {
    trim: (box, { r, face, rx, isTight, tag }) => {
      const isPale = contrastRatio(face, r.nodeSurface) < 1.5;
      const [back, front] = isPale ? [0.24, 0.6] : [0.28, 0.72];
      const sea = isPale ? r.linkColor : r.nodeSurface;
      return {
        svg: surfBand(box, isTight ? 5.6 : 9.5, rx, blendHex(face, sea, back)) + surfBand(box, isTight ? 2.6 : 5, rx, blendHex(face, sea, front)),
        lift: liftOver(box, isTight, tag),
      };
    },
    rim: (r, { ink, isHero }) => (isHero ? ink : blendHex(r.nodeSurface, r.linkColor, isDarkHex(r.nodeSurface) ? 0.7 : 0.6)),
  },
  "boba-cup": {
    outline: cupPath,
    straw: { left: -5, right: 20 },
    trim: (box, { r, face, isTight, tag }) => {
      const isLight = isDarkHex(r.inkColor);
      const isPale = contrastRatio(face, r.nodeSurface) < 1.5;
      return {
        svg: milkTea(box, { milk: blendHex(face, isLight && isPale ? r.trimColor : "#fbeeda", isPale ? 0.36 : 0.6), pearl: "#1c1013", shine: "#f6dcc0", lid: isLight ? r.nodeSurface : r.inkColor, line: isLight ? r.inkColor : r.wallColor, straw: r.accentColor, isTight, tag }),
        lift: isTight ? 1 : tag ? 0 : 2,
      };
    },
    rim: (r) => r.trimColor,
    pill: (box, { r, rx }) => rounded(box, 3.4, rx, `stroke="${r.trimColor}" stroke-width="1.3"`),
  },
};
