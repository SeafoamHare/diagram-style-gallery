import { blendHex, isDarkHex, lampOf } from "./colour.js";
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

const roofOver = ({ tag, h }) => (tag && h <= 56 ? 4.8 : tag ? 7.4 : 22);

function hallPath(box) {
  const { x, y, w, h } = box;
  const eave = y + roofOver(box) * 0.9;
  return `M${f(x)} ${f(eave)}H${f(x + w * 0.27)}V${f(y + 0.7)}H${f(x + w * 0.73)}V${f(eave)}H${f(x + w)}V${f(y + h)}H${f(x)}Z`;
}

function hallRoof(box, { tile, line, wall, gold }) {
  const { x, y, w } = box;
  const thick = roofOver(box);
  const isSmall = thick < 10;
  const middle = x + w / 2;
  const lip = isSmall ? 0.7 : 1.6;
  const slope = ({ top, low, crown, eave }) => {
    const bend = eave - (eave - crown) * 0.55;
    const dip = top + (low - top) * 0.8;
    return `M${f(middle - crown)} ${f(top)}H${f(middle + crown)}Q${f(middle + bend)} ${f(dip)} ${f(middle + eave)} ${f(low - lip)}L${f(middle + eave - 2.4)} ${f(low)}H${f(middle - eave + 2.4)}L${f(middle - eave)} ${f(low - lip)}Q${f(middle - bend)} ${f(dip)} ${f(middle - crown)} ${f(top)}Z`;
  };
  const down = ({ top, low, crown, eave }, share) => `M${f(middle + crown * share)} ${f(top + 0.8)}L${f(middle + (eave - 3) * share)} ${f(low - 0.6)}`;
  const [under, over] = [y + thick * 0.37, y + thick * 0.68];
  const layers = [{ top: y, low: under, crown: w * 0.25, eave: w / 2 + 1 }, { top: over, low: y + thick, crown: w / 2 - 5, eave: w / 2 + 6 }];
  const ribs = cells(w, 9).slice(1).map(({ at }) => (at / w) * 2 - 1);
  const lines = (shares) => layers.map((layer) => shares.map((share) => down(layer, share)).join("")).join("");
  const board = blendHex(tile, "#0b1030", 0.6);
  return rect(x + 5, under - 0.4, w - 10, over - under + 0.8, wall)
    + `<path d="${layers.map(slope).join("")}" fill="${tile}" stroke="${line}" stroke-width="${isSmall ? 0.4 : 0.7}" stroke-linejoin="round"/>`
    + (isSmall ? "" : `<path d="${lines(ribs)}" stroke="${line}" stroke-opacity="0.35" stroke-width="0.7"/><path d="${lines([-0.42, 0.42])}" stroke="${line}" stroke-width="1.5"/>`)
    + (isSmall
      ? rect(middle - 6, under - 0.4, 12, over - under + 0.8, board)
      : rect(middle - 11, under - 1.2, 22, over - under + 2.4, board, ` rx="1" stroke="${gold}" stroke-width="1.2"`))
    + rect(middle - w * 0.25 - 1, y - 0.7, w * 0.5 + 2, isSmall ? 1.1 : 1.5, gold);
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
    trim: (box, { r, rx, isHero, isTight, tag }) => {
      const face = isHero ? r.accentColor : r.nodeSurface;
      const [back, front] = isHero ? [0.28, 0.72] : [0.24, 0.6];
      const sea = isHero ? r.nodeSurface : r.linkColor;
      return {
        svg: surfBand(box, isTight ? 5.6 : 9.5, rx, blendHex(face, sea, back)) + surfBand(box, isTight ? 2.6 : 5, rx, blendHex(face, sea, front)),
        lift: liftOver(box, isTight, tag),
      };
    },
    rim: (r, { ink, isHero }) => (isHero ? ink : blendHex(r.nodeSurface, r.linkColor, isDarkHex(r.nodeSurface) ? 0.7 : 0.6)),
  },
  "hall-roof": {
    corner: 0,
    outline: hallPath,
    seat: 5.6,
    trim: (box, { r, isTight, tag }) => ({
      svg: hallRoof(box, { tile: r.trimColor, line: isDarkHex(r.inkColor) ? r.inkColor : r.wallColor, wall: isDarkHex(r.inkColor) ? r.nodeSurface : r.inkColor, gold: lampOf(r) }),
      lift: isTight ? -1 : tag ? -2 : -10,
    }),
    rim: (r) => r.trimColor,
    pill: (box, { r, rx }) => rounded(box, 3.4, rx, `stroke="${r.trimColor}" stroke-width="1.3"`),
  },
};
