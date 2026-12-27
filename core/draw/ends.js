import { adjustForContrast, blendHex, isDarkHex } from "./colour.js";
import { inkOf } from "./connector.js";
import { bowlerHat, cherryStamp, flowerHat, punchedTicket } from "./signs.js";

const LEAN = 36;
const ROOM = 0.5;
const INNER = /^__(?:start|end)_[1-9]/;
const REACH = {
  hats: { left: { x: -19, y: -18, w: 32, h: 27 }, right: { x: -13, y: -19, w: 30, h: 33 } },
  ticket: { left: { x: -25, y: -25, w: 43, h: 34 }, right: { x: -14, y: -25, w: 32, h: 32 } },
};

const pillsIn = (nodes) => nodes.filter((n) => n.shape === "pill" && !INNER.test(n.id));

function startOf({ kind, nodes, edges = [] }) {
  const pills = pillsIn(nodes);
  if (kind === "sequence") return pills[0];
  const [leads, follows] = ["from", "to"].map((side) => (n) => edges.some((e) => e[side] === n.id));
  return pills.find((n) => leads(n) && !follows(n)) || pills.find(leads) || pills.find((n) => !follows(n));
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

function endOf({ kind, nodes, edges = [] }) {
  if (kind === "sequence") return undefined;
  const stepsTo = stepsAlong(edges);
  const ends = pillsIn(nodes).filter((n) => edges.some((e) => e.to === n.id) && !edges.some((e) => e.from === n.id));
  return ends.reduce((last, n) => (last && stepsTo(last.id) >= stepsTo(n.id) ? last : n), undefined);
}

function hang(node, side, reach) {
  const [round, turn] = [node.h / 2, (LEAN * Math.PI) / 180];
  const out = round * Math.sin(turn);
  const x = side === "left" ? node.x + round - out : node.x + node.w - round + out;
  const y = node.y + round - round * Math.cos(turn);
  return { node, side, x, y, lean: side === "left" ? -LEAN : LEAN, box: { x: x + reach.x, y: y + reach.y, w: reach.w, h: reach.h } };
}

const meets = (a, b, room = 0) => a.x < b.x + b.w + room && a.x + a.w > b.x - room && a.y < b.y + b.h + room && a.y + a.h > b.y - room;

export function endsOf(r, plan) {
  const reach = REACH[r.endMarks];
  if (!reach) return [];
  const [start, end] = [startOf(plan), endOf(plan)];
  const inks = (plan.edges || []).flatMap((e) => inkOf(r, e));
  const others = [...(plan.clusters || []), ...(plan.groups || []), ...(plan.edges || []).map((e) => e.label).filter(Boolean)];
  const isClear = ({ node, box }) => !inks.some((ink) => meets(box, ink, ROOM)) && ![...others, ...plan.nodes.filter((n) => n !== node)].some((o) => meets(box, o));
  return [start && hang(start, "left", reach.left), end && hang(end, "right", reach.right)].filter(Boolean).filter(isClear);
}

const DRAW = {
  hats(r) {
    const [band, bloom] = [0.55, 0.8].map((share) => blendHex(r.inkColor, r.wallColor, share));
    return { left: (place) => bowlerHat(place, r.inkColor, band, r.wallColor), right: (place) => flowerHat(place, r.inkColor, band, bloom, r.wallColor) };
  },
  ticket(r) {
    const paper = isDarkHex(r.inkColor) ? "#f6efd9" : r.nodeSurface;
    const red = adjustForContrast("#c8402f", r.nodeSurface, 4.5);
    return { left: (place) => punchedTicket(place, { paper, ink: r.inkColor, band: r.accentColor, wall: r.wallColor }), right: (place) => cherryStamp(place, { red, paper: r.nodeSurface, wall: r.wallColor }) };
  },
};

export function renderEnds(r, plan) {
  const ends = endsOf(r, plan);
  if (!ends.length) return "";
  const draw = DRAW[r.endMarks](r);
  return ends.map((end) => draw[end.side](end)).join("");
}
