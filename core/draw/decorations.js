import { CYL_RY, HEX_INSET } from "../layout/shape.js";
import { LINE } from "../text.js";
import { adjustForContrast, blendHex, isDarkHex } from "./colour.js";
import { inkOf } from "./connector.js";
import { FACES } from "./faces.js";
import { namesOf } from "./names.js";
import { BIKE, BUS, FERRY, TAXI, TEA, STEAMER, TRAIN, TRAM, bowlerHat, bubbleTea, cherryStamp, doubleDeckTram, doubleDecker, ferry, flowerHat, punchedTicket, railCar, shareBike, soupDumplings, taxi } from "./signs.js";

const LEAN = 36;
const HALF_BRIM = 18;
const STRAIGHT = { x: 0, y: 0, lean: 0 };
const FLAT_TOPS = ["box", "round", "pill"];
const INNER = /^__(?:start|end)_[1-9]/;

const trimOf = (r, share) => blendHex(r.inkColor, r.wallColor, share);
const HANGING = {
  bowler: { side: "left", reach: { x: -19, y: -18, w: 32, h: 27 }, upright: { x: -19, y: -16.5, w: 38, h: 18.5 }, draw: (r, at) => bowlerHat(at, r.inkColor, trimOf(r, 0.55), r.wallColor) },
  "flower-hat": { side: "right", reach: { x: -13, y: -19, w: 30, h: 33 }, upright: { x: -20, y: -19, w: 41, h: 22.5 }, draw: (r, at) => flowerHat(at, r.inkColor, trimOf(r, 0.55), trimOf(r, 0.8), r.wallColor) },
  ticket: { side: "left", isFixed: true, reach: { x: -25, y: -25, w: 43, h: 34 }, draw: (r, at) => punchedTicket(at, { paper: isDarkHex(r.inkColor) ? "#f6efd9" : r.nodeSurface, ink: r.inkColor, band: r.accentColor, wall: r.wallColor }) },
  stamp: { side: "right", isFixed: true, reach: { x: -14, y: -25, w: 32, h: 32 }, draw: (r, at) => cherryStamp(at, { red: adjustForContrast("#c8402f", r.nodeSurface, 4.5), paper: r.nodeSurface, wall: r.wallColor }) },
};
const PARKED = {
  bus: { ...BUS, draw: (r, at) => doubleDecker(at, { body: r.accentColor, ink: r.inkColor, glass: isDarkHex(r.accentColor) ? "#cfe3ec" : "#3d4f5c", hub: r.wallColor }) },
  train: { ...TRAIN, draw: (r, at) => railCar(at, { body: r.nodeSurface, ink: r.inkColor, glass: blendHex(r.inkColor, r.nodeSurface, 0.3), band: r.accentColor }) },
  taxi: { ...TAXI, draw: (r, at) => taxi(at, { body: "#f7c32e", ink: isDarkHex(r.inkColor) ? r.inkColor : "#17191c", glass: "#dbe8ee", hub: "#f4f3ef" }) },
  tram: { ...TRAM, draw: (r, at) => doubleDeckTram(at, { body: "#1f7a55", ink: isDarkHex(r.inkColor) ? r.inkColor : "#0b1114", glass: "#fdf0c4", band: "#f4f3ef" }) },
  ferry: { ...FERRY, draw: (r, at) => ferry(at, { hull: "#1f6b4a", cabin: "#fbf3dc", ink: isDarkHex(r.inkColor) ? r.inkColor : "#17191c", glass: "#3d6f8c", sea: r.linkColor }) },
  "bubble-tea": { ...TEA, draw: (r, at) => bubbleTea(at, { tea: "#c98f5e", milk: "#f3dfc3", pearl: "#2b1a14", ink: isDarkHex(r.inkColor) ? r.inkColor : "#17191c", straw: r.accentColor, glass: "#f4f3ef" }) },
  "share-bike": { ...BIKE, draw: (r, at) => shareBike(at, { body: "#f6c52f", ink: isDarkHex(r.inkColor) ? r.inkColor : "#17191c", tyre: r.inkColor }) },
  "soup-dumplings": { ...STEAMER, draw: (r, at) => soupDumplings(at, { cane: "#d9a765", dark: "#7c5128", dough: "#fbf3e4", ink: isDarkHex(r.inkColor) ? r.inkColor : "#17191c", steam: r.inkColor }) },
};
export const DECORATIONS = [...Object.keys(HANGING), ...Object.keys(PARKED)];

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

const PAIRS = { hats: ["bowler", "flower-hat"], ticket: ["ticket", "stamp"], "share-bike": ["share-bike"] };
function openingSet(r, plan) {
  const [first, last] = PAIRS[r.endMarks] || [];
  const key = PARKED[r.focusMark] && plan.nodes.find((n) => n.role === "core" && FLAT_TOPS.includes(n.shape));
  return [[first && startOf(plan), first], [last && endOf(plan), last], [key, r.focusMark]].filter(([node]) => node);
}
function chosenSet({ nodes, decorations }) {
  const chosen = nodes.filter((n) => n.shape !== "bar" && Object.hasOwn(decorations, n.id)).map((n) => [n, decorations[n.id]]);
  return [HANGING, PARKED].flatMap((group) => chosen.filter(([, kind]) => Object.hasOwn(group, kind)));
}

const other = (side) => (side === "left" ? "right" : "left");
const flipped = ({ x, w, ...rest }) => ({ ...rest, x: -x - w, w });
const at = ({ x, y }, box) => ({ ...box, x: x + box.x, y: y + box.y });
const turned = (box, degrees) => {
  const [cos, sin] = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)];
  const corners = [box.x, box.x + box.w].flatMap((x) => [box.y, box.y + box.h].map((y) => [x * cos - y * sin, x * sin + y * cos]));
  const [xs, ys] = [0, 1].map((i) => corners.map((corner) => corner[i]));
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
};

function cornerOf(r, { shape, h }) {
  if (shape === "pill") return h / 2;
  if (shape === "hex" || shape === "store") return 0;
  return Math.min(h / 2, shape === "round" ? Math.max(r.nodeRadius, 8) : r.nodeRadius);
}
function riseOf({ w, h, titleLines, subLines }) {
  const words = titleLines.length * LINE.title + subLines.length * LINE.sub;
  return Math.max(h / 8, Math.min(h / 4, (h - words) / 2 - (HALF_BRIM * h) / Math.hypot(w, h)));
}
function slopeOf(node, side) {
  const degrees = (Math.atan2(node.h, node.w) * 180) / Math.PI;
  const [way, rise] = [side === "left" ? -1 : 1, riseOf(node)];
  return { x: node.x + node.w * (0.5 + (way * rise) / node.h), y: node.y + rise, lean: way * degrees };
}
function hookOf(r, node, side) {
  if (node.shape === "diamond") return slopeOf(node, side);
  const [round, turn] = [cornerOf(r, node), (LEAN * Math.PI) / 180];
  const out = round * Math.sin(turn);
  const inset = node.shape === "hex" ? HEX_INSET : 0;
  return {
    x: side === "left" ? node.x + inset + round - out : node.x + node.w - inset - round + out,
    y: node.y + round - round * Math.cos(turn) + (node.shape === "store" ? CYL_RY - 1 : 0),
    lean: side === "left" ? -LEAN : LEAN,
  };
}

function hungOn(r, node, kind, side) {
  const { side: home, reach, upright, isFixed, draw } = HANGING[kind];
  const hook = hookOf(r, node, side);
  if (isFixed) {
    const slope = node.shape === "diamond" ? { ...hook, x: hook.x + (side === "left" ? -4 : 4), y: hook.y - 5 } : hook;
    return { ...slope, side, box: at(slope, reach), svg: draw(r, slope) };
  }
  const isHome = side === home;
  const space = node.shape === "diamond" ? turned(isHome ? upright : flipped(upright), hook.lean) : isHome ? reach : flipped(reach);
  const svg = isHome ? draw(r, hook) : `<g transform="matrix(-1 0 0 1 ${+(hook.x * 2).toFixed(1)} 0)">${draw(r, { ...hook, lean: -hook.lean })}</g>`;
  return { ...hook, side, box: at(hook, space), svg };
}
const strawOn = (r, { shape }, side) => (["box", "round"].includes(shape) && FACES[r.nodeStyle]?.straw?.[side]) || 0;

function parkedOn(r, node, kind, side) {
  const { w, h, draw } = PARKED[kind];
  if (node.shape === "diamond") {
    const { x, y, lean } = slopeOf(node, side);
    const place = { x: x - w / 2, y: y - h - 1.4 };
    return { side, box: at({ x, y }, turned({ x: -w / 2, y: -h - 1.4, w, h }, lean)), svg: `<g transform="rotate(${+lean.toFixed(1)} ${+x.toFixed(1)} ${+y.toFixed(1)})">${draw(r, place)}</g>` };
  }
  const inset = node.shape === "pill" ? node.h / 2 - 6 : node.shape === "hex" ? HEX_INSET + 4 : 8 + strawOn(r, node, side);
  const place = { x: side === "left" ? node.x + inset : node.x + node.w - inset - w, y: node.y - h - 1.4 + (node.shape === "store" ? 2 : 0) };
  return { side, isBehind: true, isRoomy: place.x >= node.x && place.x + w <= node.x + node.w, box: { ...place, w, h }, svg: draw(r, place) };
}
function stuckBelow(r, node, kind, side) {
  const { upright, reach, draw, ...size } = HANGING[kind] || PARKED[kind];
  const shape = upright || reach || { x: 0, y: 0, w: size.w, h: size.h };
  const across = node.shape === "diamond" ? node.w * (0.5 - riseOf(node) / node.h) - 6 : (node.shape === "hex" ? HEX_INSET : 0) + cornerOf(r, node) * 0.3 - 4;
  const up = node.shape === "diamond" ? riseOf(node) - 8 : cornerOf(r, node) * 0.3 - 5;
  const middle = { x: side === "left" ? node.x + across : node.x + node.w - across, y: node.y + node.h - up };
  const place = { x: middle.x - shape.x - shape.w / 2, y: middle.y - shape.y - shape.h / 2, lean: 0 };
  return { side, box: at(place, shape), svg: draw(r, place) };
}

function spotsFor(r, node, kind, isChosen) {
  const isHanging = Object.hasOwn(HANGING, kind);
  const home = isHanging ? HANGING[kind].side : "right";
  const above = (side) => (isHanging ? hungOn : parkedOn)(r, node, kind, side);
  if (isChosen) return [above(home), above(other(home)), stuckBelow(r, node, kind, home), stuckBelow(r, node, kind, other(home))];
  return isHanging || node.shape === "pill" ? [above(home)] : [above(home), above(other(home))];
}

const meets = (a, b, room = 0) => a.x < b.x + b.w + room && a.x + a.w > b.x - room && a.y < b.y + b.h + room && a.y + a.h > b.y - room;
const isInside = (a, b) => a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h;

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {any} plan
 * @returns {{ kind: string, node: any, side: string, box: { x: number, y: number, w: number, h: number }, svg: string, isBehind?: boolean }[]}
 */
export function decorationsOn(r, plan) {
  const isChosen = Boolean(plan.decorations);
  const wanted = isChosen ? chosenSet(plan) : openingSet(r, plan);
  if (!wanted.length) return [];
  const links = [...(plan.edges || []), ...(plan.messages || [])];
  const inks = links.flatMap((e) => inkOf(r, e));
  const groups = [...(plan.clusters || []), ...(plan.groups || [])];
  const solids = [...namesOf(r, plan).flat(), ...links.map((e) => e.label).filter(Boolean), ...(plan.blocks || []), ...(plan.notes || []), ...(plan.foot || [])];
  const placed = [];
  for (const [node, kind] of wanted) {
    if (placed.some((one) => one.node === node)) continue;
    const isParked = Object.hasOwn(PARKED, kind);
    const others = [...solids, ...plan.nodes.filter((n) => n !== node), ...placed.map((one) => one.box)];
    const isClear = ({ box, isRoomy = true }) => {
      const room = isParked ? { x: box.x - 3, y: box.y, w: box.w + 6, h: box.h + 1.4 } : box;
      return isRoomy && box.x > 4 && box.y > 4 && box.x + box.w < plan.width - 4 && box.y + box.h < plan.height - 4
        && !inks.some((ink) => meets(room, ink, isParked ? 0 : 0.5)) && !others.some((o) => meets(room, o))
        && !groups.some((g) => meets(box, { ...g, y: g.y - 10, h: g.h + 10 }) && !((isChosen || isParked) && isInside(box, g)));
    };
    const spot = spotsFor(r, node, kind, isChosen).find(isClear);
    if (spot) placed.push({ ...spot, kind, node });
  }
  return placed;
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {string} kind
 * @returns {string}
 */
export function decorationIcon(r, kind) {
  const { upright, reach, draw, ...size } = HANGING[kind] || PARKED[kind];
  const { x, y, w, h } = upright || reach || { x: -1, y: -1, w: size.w + 2, h: size.h + 2 };
  return `<svg viewBox="${x} ${y} ${w} ${h}" aria-hidden="true">${draw(r, STRAIGHT)}</svg>`;
}

/**
 * @param {unknown} raw
 * @returns {Record<string, string> | undefined}
 */
export function readDecorations(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  return Object.fromEntries(Object.entries(raw).filter(([id, kind]) => id.length <= 1000 && DECORATIONS.includes(kind)));
}
