import { adjustForContrast, blendHex, isDarkHex } from "./colour.js";
import { inkOf } from "./connector.js";
import { bowlerHat, cherryStamp, flowerHat, punchedTicket } from "./signs.js";

export const FLAT_TOPS = ["box", "round", "pill"];
const LEAN = 36;
const ROOM = 0.5;
const INNER = /^__(?:start|end)_[1-9]/;

const trimOf = (r, share) => blendHex(r.inkColor, r.wallColor, share);
const START = {
  bowler: { reach: { x: -19, y: -18, w: 32, h: 27 }, draw: (r, place) => bowlerHat(place, r.inkColor, trimOf(r, 0.55), r.wallColor) },
  ticket: {
    reach: { x: -25, y: -25, w: 43, h: 34 },
    draw: (r, place) => punchedTicket(place, { paper: isDarkHex(r.inkColor) ? "#f6efd9" : r.nodeSurface, ink: r.inkColor, band: r.accentColor, wall: r.wallColor }),
  },
};
const END = {
  "flower-hat": { reach: { x: -13, y: -19, w: 30, h: 33 }, draw: (r, place) => flowerHat(place, r.inkColor, trimOf(r, 0.55), trimOf(r, 0.8), r.wallColor) },
  stamp: {
    reach: { x: -14, y: -25, w: 32, h: 32 },
    draw: (r, place) => cherryStamp(place, { red: adjustForContrast("#c8402f", r.nodeSurface, 4.5), paper: r.nodeSurface, wall: r.wallColor }),
  },
};

const hangersIn = ({ steps, nodes }) => nodes.filter((n) => (steps ? FLAT_TOPS.includes(n.shape) : n.shape === "pill") && !INNER.test(n.id));

export function startOf(plan) {
  const { kind, edges = [] } = plan;
  const boxes = hangersIn(plan);
  if (kind === "sequence") return boxes[0];
  const [leads, follows] = ["from", "to"].map((side) => (n) => edges.some((e) => e[side] === n.id));
  return boxes.find((n) => leads(n) && !follows(n)) || boxes.find(leads) || boxes.find((n) => !follows(n));
}

function stepsAlong(edges) {
  const steps = new Map();
  return function to(id) {
    if (!steps.has(id)) {
      steps.set(id, 0);
      steps.set(id, Math.max(0, ...edges.filter((e) => e.to === id).map((e) => to(e.from) + 1)));
    }
    return steps.get(id);
  };
}

export function endOf(plan) {
  const { kind, edges = [] } = plan;
  if (kind === "sequence") return undefined;
  const stepsTo = stepsAlong(edges);
  const ends = hangersIn(plan).filter((n) => edges.some((e) => e.to === n.id) && !edges.some((e) => e.from === n.id));
  return ends.reduce((last, n) => (last && stepsTo(last.id) >= stepsTo(n.id) ? last : n), undefined);
}

function cornerOf(r, { shape, h }) {
  if (shape === "pill") return h / 2;
  return Math.min(h / 2, shape === "round" ? Math.max(r.nodeRadius, 8) : r.nodeRadius);
}

function hang(r, node, side, { reach, draw }) {
  const [round, turn] = [cornerOf(r, node), (LEAN * Math.PI) / 180];
  const out = round * Math.sin(turn);
  const x = side === "left" ? node.x + round - out : node.x + node.w - round + out;
  const y = node.y + round - round * Math.cos(turn);
  return { node, side, x, y, lean: side === "left" ? -LEAN : LEAN, box: { x: x + reach.x, y: y + reach.y, w: reach.w, h: reach.h }, draw };
}

const meets = (a, b, room = 0) => a.x < b.x + b.w + room && a.x + a.w > b.x - room && a.y < b.y + b.h + room && a.y + a.h > b.y - room;

export function endsOf(r, plan) {
  const wanted = [[START[r.startMark], startOf, "left"], [END[r.endMark], endOf, "right"]];
  const hung = wanted.flatMap(([mark, find, side]) => {
    const node = mark && find(plan);
    return node ? [hang(r, node, side, mark)] : [];
  });
  if (!hung.length) return [];
  const inks = (plan.edges || []).flatMap((e) => inkOf(r, e));
  const others = [...(plan.clusters || []), ...(plan.groups || []), ...(plan.edges || []).map((e) => e.label).filter(Boolean)];
  return hung.filter(({ node, box }) => !inks.some((ink) => meets(box, ink, ROOM)) && ![...others, ...plan.nodes.filter((n) => n !== node)].some((o) => meets(box, o)));
}

export const renderEnds = (r, plan) => endsOf(r, plan).map((end) => `<g data-extra="${end.side === "left" ? "start" : "end"}">${end.draw(r, end)}</g>`).join("");
