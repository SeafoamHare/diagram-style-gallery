import { FONT, LINE, textWidth, wrapText } from "../text.js";
import { CYL_RY } from "./shape.js";

const MARGIN = 36;
const TEXT = { size: FONT.label, em: 0.6, line: 15 };
const LOOP = { w: 34, h: 20 };
const BAR = 5;

const widest = (lines) => Math.max(0, ...lines.map((l) => textWidth(l, TEXT.size, TEXT.em)));
const wrapAll = (lines, max) => lines.flatMap((l) => wrapText(l, TEXT.size, TEXT.em, max));

export function layoutSequence(graph) {
  const column = new Map(graph.nodes.map((n, i) => [n.id, i]));
  const boxes = graph.nodes.map((n) => {
    const titleLines = wrapText(n.lines[0], FONT.title, 0.58, 150);
    const subLines = n.lines.slice(1).flatMap((l) => wrapText(l, FONT.sub, 0.6, 160));
    const tw = Math.max(...titleLines.map((l) => textWidth(l, FONT.title, 0.58)), ...subLines.map((l) => textWidth(l, FONT.sub, 0.6)));
    const th = titleLines.length * LINE.title + subLines.length * LINE.sub;
    return { ...n, titleLines, subLines, w: Math.ceil(Math.max(112, tw + (n.shape === "pill" ? 52 : 36)) / 4) * 4, h: Math.max(48, th + 26) + (n.shape === "store" ? CYL_RY * 2 : 0) };
  });
  const boxH = Math.max(...boxes.map((b) => b.h));

  const events = graph.events.map((e) => {
    if (e.type === "message") {
      const text = e.lines.length ? wrapAll(e.lines, 210) : [];
      const lines = e.number === undefined ? text : [`${e.number}. ${text[0] || ""}`.trim(), ...text.slice(1)];
      return { ...e, lines, w: widest(lines), a: column.get(e.from), b: column.get(e.to) };
    }
    if (e.type === "note") {
      const lines = wrapAll(e.lines, 190);
      return { ...e, lines, w: Math.max(72, widest(lines) + 22), h: lines.length * TEXT.line + 14, a: column.get(e.from), b: column.get(e.to) };
    }
    return e;
  });

  const gaps = [];
  let [before, after] = [0, 0];
  boxes.forEach((b, i) => { if (i) gaps.push([i - 1, i, (boxes[i - 1].w + b.w) / 2 + 28]); });
  const beside = (i, need) => { if (i + 1 < boxes.length) gaps.push([i, i + 1, need]); else after = Math.max(after, need); };
  for (const e of events) {
    if (e.type === "message") {
      const [lo, hi] = [Math.min(e.a, e.b), Math.max(e.a, e.b)];
      if (lo === hi) beside(lo, LOOP.w + e.w + 26);
      else gaps.push([lo, hi, e.w + 44]);
    } else if (e.type === "note") {
      const [lo, hi] = [Math.min(e.a, e.b), Math.max(e.a, e.b)];
      if (e.side === "right") beside(lo, e.w + 28);
      else if (e.side === "left") { if (lo) gaps.push([lo - 1, lo, e.w + 28]); else before = Math.max(before, e.w + 28); }
      else if (lo === hi) {
        beside(lo, e.w / 2 + 18);
        if (lo) gaps.push([lo - 1, lo, e.w / 2 + 18]); else before = Math.max(before, e.w / 2 + 10);
      } else gaps.push([lo, hi, e.w - 44]);
    }
  }
  const x = boxes.map(() => 0);
  for (let i = 1; i < x.length; i++) x[i] = Math.max(...gaps.filter(([, hi]) => hi === i).map(([lo, , need]) => x[lo] + need));

  let y = boxH;
  let last = y;
  const messages = [];
  const notes = [];
  const blocks = [];
  const bars = [];
  const ends = new Map();
  const stack = [];
  const active = boxes.map(() => []);
  const reach = (lo, hi) => { for (const b of stack) { b.lo = Math.min(b.lo, lo); b.hi = Math.max(b.hi, hi); } };
  y += 12;
  for (const e of events) {
    if (e.type === "message") {
      const own = e.a === e.b;
      y += (own ? 6 : e.lines.length * TEXT.line) + 14;
      const left = Math.min(x[e.a], x[e.b]);
      const labelH = e.lines.length * TEXT.line;
      messages.push({ ...e, y, own, label: e.lines.length ? (own
        ? { x: x[e.a] + LOOP.w + 10, y: y + LOOP.h / 2 - labelH / 2, w: e.w + 8, h: labelH, start: true }
        : { x: (x[e.a] + x[e.b]) / 2 - e.w / 2 - 4, y: y - labelH - 5, w: e.w + 8, h: labelH }) : null });
      reach(left - 24, own ? x[e.a] + LOOP.w + e.w + 26 : Math.max(x[e.a], x[e.b]) + 24);
      last = y;
      if (own) { y += Math.max(LOOP.h, labelH / 2 + 10); last = y; }
      y += 8;
    } else if (e.type === "note") {
      const [lo, hi] = [Math.min(e.a, e.b), Math.max(e.a, e.b)];
      const w = e.side === "over" && lo !== hi ? Math.max(e.w, x[hi] - x[lo] + 44) : e.w;
      const nx = e.side === "right" ? x[lo] + 14 : e.side === "left" ? x[lo] - 14 - w : (x[lo] + x[hi]) / 2 - w / 2;
      y += 10;
      notes.push({ x: nx, y, w, h: e.h, lines: e.lines });
      reach(nx - 12, nx + w + 12);
      y += e.h + 4;
      last = y;
    } else if (e.type === "open") {
      y += 12;
      stack.push({ kind: e.kind, label: e.label, y, parts: [], lo: Infinity, hi: -Infinity, depth: stack.length });
      y += e.kind === "rect" ? 4 : 24;
    } else if (e.type === "part") {
      y += 12;
      stack[stack.length - 1].parts.push({ y, label: e.label });
      y += 20;
    } else if (e.type === "close") {
      const b = stack.pop();
      y += 12;
      if (b.lo > b.hi) [b.lo, b.hi] = [x[0] - 24, x[x.length - 1] + 24];
      const tab = b.kind === "rect" ? 0 : textWidth(b.kind, 9, 0.75) + 18;
      b.hi = Math.max(b.hi, b.lo + tab + widest([b.label]) + 28, ...b.parts.map((q) => b.lo + widest([q.label]) + 32));
      blocks.push({ kind: b.kind, label: b.label, parts: b.parts, depth: b.depth, tab, x: b.lo, y: b.y, w: b.hi - b.lo, h: y - b.y });
      reach(b.lo - 10, b.hi + 10);
      y += 6;
    } else if (e.type === "on") {
      active[column.get(e.id)].push(last);
    } else if (e.type === "off") {
      const i = column.get(e.id);
      const from = active[i].pop();
      if (from !== undefined) bars.push({ i, from, to: Math.max(last, from + 12), level: active[i].length });
    } else if (e.type === "destroy") {
      ends.set(column.get(e.id), y + 6);
    }
  }
  y += 16;
  active.forEach((list, i) => list.forEach((from, level) => bars.push({ i, from, to: y - 6, level })));

  const repeat = y - boxH > 520;
  const foot = repeat ? y : null;
  const height = repeat ? y + boxH : y;
  const groups = graph.groups.map((g) => {
    const at = g.members.map((id) => column.get(id));
    const [lo, hi] = [Math.min(...at), Math.max(...at)];
    return { title: g.title, x: x[lo] - boxes[lo].w / 2 - 10, w: x[hi] - x[lo] + (boxes[lo].w + boxes[hi].w) / 2 + 20 };
  });
  const headroom = groups.length ? 34 : 0;

  const left = Math.min(-before, x[0] - boxes[0].w / 2, ...blocks.map((b) => b.x), ...groups.map((g) => g.x));
  const right = Math.max(x[x.length - 1] + after, x[x.length - 1] + boxes[boxes.length - 1].w / 2, ...blocks.map((b) => b.x + b.w), ...groups.map((g) => g.x + g.w));
  const dx = MARGIN - left;
  const dy = MARGIN + headroom;
  const round = (v) => Math.round(v * 10) / 10;
  const move = (o) => ({ ...o, x: round(o.x + dx), y: round(o.y + dy) });
  const place = (row) => boxes.map((b, i) => ({ ...b, x: round(x[i] - b.w / 2 + dx), y: round(row + (boxH - b.h) / 2 + dy) }));
  const lineOf = (i) => round(x[i] + dx);
  return {
    kind: "sequence",
    width: Math.ceil(right - left + MARGIN * 2),
    height: Math.ceil(height + headroom + (groups.length ? 10 : 0) + MARGIN * 2),
    horizontal: false,
    nodes: place(0),
    foot: repeat ? place(foot).filter((b, i) => !ends.has(i)) : [],
    lifelines: boxes.map((b, i) => ({ x: lineOf(i), y1: round(boxH + dy - (boxH - b.h) / 2), y2: round((ends.get(i) || (repeat ? foot + (boxH - b.h) / 2 : height)) + dy), cut: ends.has(i) })),
    bars: bars.map((b) => ({ x: round(lineOf(b.i) - BAR + b.level * 4), y: round(b.from + dy), w: BAR * 2, h: round(b.to - b.from) })),
    groups: groups.map((g) => ({ title: g.title, x: round(g.x + dx), y: MARGIN - 4, w: round(g.w), h: round(height + headroom + 14) })),
    blocks: blocks.sort((a, b) => a.depth - b.depth).map((b) => ({ ...move(b), w: round(b.w), h: round(b.h), parts: b.parts.map((q) => ({ ...q, y: round(q.y + dy) })) })),
    notes: notes.map((n) => ({ ...move(n), w: round(n.w) })),
    messages: messages.map((m) => {
      const [xa, xb] = [lineOf(m.a), lineOf(m.b)];
      const at = round(m.y + dy);
      const barAt = (i) => bars.filter((b) => b.i === i && m.y >= b.from - 0.5 && m.y <= b.to + 0.5);
      const side = (i, way) => { const on = barAt(i); return on.length ? way * BAR + (way > 0 ? Math.max(...on.map((b) => b.level)) * 4 : 0) : 0; };
      const way = Math.sign(xb - xa);
      const points = m.own
        ? [[xa + side(m.a, 1), at], [xa + LOOP.w, at], [xa + LOOP.w, at + LOOP.h], [xa + side(m.a, 1), at + LOOP.h]]
        : [[xa + side(m.a, way), at], [xb + side(m.b, -way), at]];
      return { points, kind: m.kind, head: m.head, tail: m.tail, lines: m.lines, label: m.label && { ...move(m.label), w: round(m.label.w) } };
    }),
    clusters: [],
    edges: [],
  };
}
