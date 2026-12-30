import { titleWidth } from "./blocks.js";
import { planCuts } from "./folds.js";
import { ARROW, MARGIN, PAD, TITLE_PAD, TRACK } from "./spacing.js";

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
  const plans = planCuts({ items, segments }, across, { layerCount, framesOf, horizontal });
  const reach = (band, chosen, unused) => {
    const leftBehind = band.from > 0 && chosen[band.from - 1] ? chosen[band.from - 1].kept : [];
    const keptHere = chosen[band.to];
    const here = [
      ...items.filter((it) => it.layer >= band.from && it.layer <= band.to && !leftBehind.includes(it) && !unused.has(it)),
      ...(keptHere ? keptHere.kept.map((it) => ({ ...it, pos: keptHere.keptPos.get(it) })) : []),
      ...clusterBlocks.filter((b) => b.lo <= band.to && band.from <= b.hi),
    ];
    return [Math.min(...here.map((it) => it.pos - it.before)), Math.max(...here.map((it) => it.pos + it.after))];
  };

  const lay = (cuts, limit) => {
    const layerStart = [];
    const trackBase = [];
    const keptStart = [];
    const chosen = [];
    const bands = [{ from: 0 }];
    let main = pads[0].start;
    const order = cuts.slice().sort((p, q) => p - q);
    const shapeAt = (l, plan) => {
      const i = order.indexOf(l);
      return plan.shape(i ? order[i - 1] + 1 : 0, i < order.length - 1 ? order[i + 1] : layerCount - 1);
    };
    for (let l = 0; l < layerCount; l++) {
      const band = bands.at(-1);
      layerStart[l] = main;
      main += thick[l];
      if (l === layerCount - 1) { Object.assign(band, { to: l, end: main + pads[l].end }); break; }
      main += pads[l].end + 14;
      trackBase[l] = main;
      if (cuts.includes(l)) {
        const variant = (plan) => {
          const { rows, tops } = shapeAt(l, plan);
          const below = main + Math.max(0, rows - 1) * TRACK;
          const keptAt = below + 12 + plan.keptZone + ARROW;
          return { plan, tops, keptAt, end: plan.kept.length ? keptAt + plan.keptThick : below + 2 };
        };
        const { skip, keep } = plans[l];
        const kept = keep === skip ? null : variant(keep);
        const { plan, tops, keptAt, end } = kept && kept.end <= limit + 0.5 ? kept : variant(skip);
        chosen[l] = plan;
        if (plan.kept.length) keptStart[l] = keptAt;
        Object.assign(band, { to: l, end });
        bands.push({ from: l + 1 });
        main = (tops ? 2 + (tops - 1) * TRACK + 12 + ARROW : 0) + pads[l + 1].start;
      } else main += Math.max(0, trackCount[l] - 1) * TRACK + 12 + labelZone[l + 1] + pads[l + 1].start + ARROW;
    }
    const unused = new Set(order.flatMap((l) => [...shapeAt(l, chosen[l]).unused]));
    let at = 0;
    for (const band of bands) {
      const [lo, hi] = reach(band, chosen, unused);
      band.shift = at - lo;
      band.edge = at + hi - lo;
      const next = chosen[band.to];
      at = band.edge + (next ? next.gutter * 2 + Math.max(0, next.crossing.length - 1) * TRACK : 0);
    }
    return {
      layerStart, trackBase, keptStart, bands, chosen,
      mainSize: Math.max(...bands.map((b) => b.end)), crossSize: at,
      lines: order.reduce((sum, l) => sum + chosen[l].crossing.length, 0),
    };
  };
  const fold = (cuts) => lay(cuts, lay(cuts, -Infinity).mainSize);
  const outerSize = ({ mainSize, crossSize }) => ({
    width: Math.ceil((horizontal ? mainSize : crossSize) + MARGIN * 2),
    height: Math.ceil((horizontal ? crossSize : mainSize) + MARGIN * 2),
  });

  const cuttable = mirrored ? [] : thick.slice(1).map((_, l) => l).filter((l) => plans[l].skip.crossing.length <= 4 && !clusterBlocks.some((b) => b.lo <= l && l < b.hi));
  return { thick, clusterBlocks, startPad, labelZone, fold, outerSize, cuttable };
}
