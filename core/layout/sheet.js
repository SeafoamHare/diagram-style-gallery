import { titleWidth } from "./blocks.js";
import { ARROW, GUTTER, MARGIN, PAD, TITLE_PAD, TRACK } from "./spacing.js";

export function measureSheet({ items, segments }, { allBlocks }, { layerCount, trackCount, framesOf, horizontal, mirrored }) {
  const titleAtStart = !horizontal && !mirrored;
  const titleAtEnd = !horizontal && mirrored;
  const thick = Array.from({ length: layerCount }, (_, l) => Math.max(0, ...items.filter((it) => it.layer === l).map((it) => it.long)));
  const clusterBlocks = allBlocks.filter((b) => b.cluster).sort((p, q) => framesOf(p.cluster.index).length - framesOf(q.cluster.index).length);
  const widened = new Map();
  const nested = (b, side, own) => own + (widened.get(b) || 0) / 2 + Math.max(0, ...b.children.filter((c) => c.cluster && c[side] === b[side]).map((c) => nested(c, side, own)));
  const padBlocks = () => {
    for (const b of clusterBlocks) {
      b.padLo = nested(b, "lo", titleAtStart ? TITLE_PAD : PAD);
      b.padHi = nested(b, "hi", titleAtEnd ? TITLE_PAD : PAD);
    }
  };
  const startPad = (l) => Math.max(0, ...clusterBlocks.filter((b) => b.lo === l).map((b) => b.padLo));
  const endPad = (l) => Math.max(0, ...clusterBlocks.filter((b) => b.hi === l).map((b) => b.padHi));
  const labelZone = Array.from({ length: layerCount }, (_, l) => {
    const labels = segments.filter((s) => s.last && s.to.layer === l && s.e.labelW);
    return labels.length ? (horizontal ? Math.max(...labels.map((s) => s.e.labelW)) + 6 : 20) : 0;
  });
  const between = (l) => endPad(l) + 14 + Math.max(0, trackCount[l] - 1) * TRACK + 12 + labelZone[l + 1] + startPad(l + 1) + ARROW;
  const lengthOf = (b) => {
    let length = b.padLo + b.padHi + thick[b.hi];
    for (let l = b.lo; l < b.hi; l++) length += thick[l] + between(l);
    return length;
  };
  padBlocks();
  if (horizontal) for (const b of clusterBlocks.slice().reverse()) {
    widened.set(b, Math.max(0, titleWidth(b.cluster) - lengthOf(b)));
    padBlocks();
  }
  const pads = thick.map((_, l) => ({ start: startPad(l), end: endPad(l) }));
  const across = thick.map((_, l) => segments.filter((s) => s.from.layer === l && s.e.src.kind !== "hidden").sort((p, q) => p.fromPort - q.fromPort || p.e.id - q.e.id));
  const run = (l) => Math.max(0, across[l].length - 1) * TRACK;
  const reach = thick.map((_, l) => {
    const here = [...items.filter((it) => it.layer === l), ...clusterBlocks.filter((b) => b.lo <= l && l <= b.hi)];
    return [Math.min(...here.map((it) => it.pos - it.before)), Math.max(...here.map((it) => it.pos + it.after))];
  });

  const fold = (cuts) => {
    const layerStart = [];
    const trackBase = [];
    const bands = [{ from: 0 }];
    let main = pads[0].start;
    for (let l = 0; l < layerCount; l++) {
      const band = bands.at(-1);
      layerStart[l] = main;
      main += thick[l];
      if (l === layerCount - 1) { Object.assign(band, { to: l, end: main + pads[l].end }); break; }
      main += pads[l].end + 14;
      trackBase[l] = main;
      const ahead = labelZone[l + 1] + pads[l + 1].start + ARROW;
      if (cuts.includes(l)) {
        Object.assign(band, { to: l, end: main + run(l) + 2 });
        bands.push({ from: l + 1 });
        main = 2 + run(l) + 12 + ahead;
      } else main += Math.max(0, trackCount[l] - 1) * TRACK + 12 + ahead;
    }
    let at = 0;
    for (const band of bands) {
      const layers = reach.slice(band.from, band.to + 1);
      const lo = Math.min(...layers.map((r) => r[0]));
      band.shift = at - lo;
      band.edge = at + Math.max(...layers.map((r) => r[1])) - lo;
      at = band.edge + (band.to < layerCount - 1 ? GUTTER * 2 + run(band.to) : 0);
    }
    return { layerStart, trackBase, bands, mainSize: Math.max(...bands.map((b) => b.end)), crossSize: at };
  };
  const outerSize = ({ mainSize, crossSize }) => ({
    width: Math.ceil((horizontal ? mainSize : crossSize) + MARGIN * 2),
    height: Math.ceil((horizontal ? crossSize : mainSize) + MARGIN * 2),
  });

  const cuttable = mirrored ? [] : thick.slice(1).map((_, l) => l).filter((l) => across[l].length <= 4 && !clusterBlocks.some((b) => b.lo <= l && l < b.hi));
  return { thick, clusterBlocks, startPad, labelZone, across, fold, outerSize, cuttable };
}
