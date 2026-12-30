import { FONT, LINE, textWidth, wrapText } from "../text.js";

export const CYL_RY = 6;
export const HEX_INSET = 16;

export function measure(node, horizontal, inLabels, outCount) {
  const maxW = node.shape === "diamond" ? 150 : 230;
  const titleLines = wrapText(node.lines[0], FONT.title, 0.58, maxW);
  const subLines = node.lines.slice(1).flatMap((l) => wrapText(l, FONT.sub, 0.6, maxW + 10));
  const tw = Math.max(
    ...titleLines.map((l) => textWidth(l, FONT.title, 0.58)),
    ...subLines.map((l) => textWidth(l, FONT.sub, 0.6)),
  );
  const th = titleLines.length * LINE.title + subLines.length * LINE.sub;
  let w;
  let h;
  if (node.shape === "bar") {
    [w, h] = horizontal ? [12, 64] : [96, 12];
  } else if (node.shape === "diamond" && !tw) {
    [w, h] = [72, 52];
  } else if (node.shape === "diamond") {
    w = Math.max(132, tw * 1.35 + 56);
    h = Math.max(72, th * 1.5 + 40);
  } else {
    w = Math.max(132, tw + 40);
    h = Math.max(52, th + 30);
    if (node.shape === "pill") w = Math.max(w, tw + h);
    if (node.shape === "store") h += CYL_RY * 2;
    if (node.shape === "hex") w = Math.max(w, tw + 24 + HEX_INSET * 2);
  }

  const slots = horizontal ? inLabels.map(() => 20) : inLabels.map((lw) => Math.max(22, lw + 12));
  const inNeed = slots.reduce((a, b) => a + b, 0) + 16;
  const outNeed = outCount * (horizontal ? 20 : 24) + 16;
  const need = Math.max(inNeed, outNeed) * (node.shape === "diamond" ? 1.35 : 1);
  if (horizontal) h = Math.max(h, need);
  else w = Math.max(w, need);
  return { w: Math.ceil(w / 4) * 4, h: Math.ceil(h / 4) * 4, titleLines, subLines };
}

export function outline(it, off, horizontal) {
  if (it.dummy) return 0;
  const half = it.main / 2;
  off = Math.min(Math.abs(off), it.half);
  if (it.node.shape === "diamond") return half * (1 - off / it.half);
  if (it.node.shape === "store" && !horizontal) return half - CYL_RY * (1 - Math.sqrt(1 - (off / it.half) ** 2));
  if (it.node.shape === "hex") {
    if (horizontal) return half - HEX_INSET * (off / it.half);
    return off > it.half - HEX_INSET ? half * ((it.half - off) / HEX_INSET) : half;
  }
  if (it.node.shape === "pill") {
    const r = Math.min(half, it.half);
    const into = off - (it.half - r);
    return into > 0 ? half - r + Math.sqrt(Math.max(0, r * r - into * into)) : half;
  }
  return half;
}

export function reach(it, off, horizontal) {
  if (it.dummy) return 0;
  const need = Math.abs(off);
  if (outline(it, it.half, horizontal) >= need) return it.half;
  let [lo, hi] = [0, it.half];
  for (let k = 0; k < 24; k++) {
    const mid = (lo + hi) / 2;
    if (outline(it, mid, horizontal) >= need) lo = mid;
    else hi = mid;
  }
  return lo;
}
