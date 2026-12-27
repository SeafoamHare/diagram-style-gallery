import { blendHex, isDarkHex } from "./colour.js";
import { FLAT_TOPS, endsOf } from "./ends.js";
import { BUS, TRAIN, doubleDecker, railCar } from "./signs.js";

const ROOM = 3;

const VEHICLES = {
  bus: { ...BUS, draw: (r, at) => doubleDecker(at, { body: r.accentColor, ink: r.inkColor, glass: isDarkHex(r.accentColor) ? "#cfe3ec" : "#3d4f5c", hub: r.wallColor }) },
  train: { ...TRAIN, draw: (r, at) => railCar(at, { body: r.nodeSurface, ink: r.inkColor, glass: blendHex(r.inkColor, r.nodeSurface, 0.3), band: r.accentColor }) },
};

export const keyOf = ({ nodes }) => nodes.find((n) => n.role === "core" && FLAT_TOPS.includes(n.shape));

export function renderFocusMark(r, plan, taken) {
  const vehicle = VEHICLES[r.focusMark];
  const key = vehicle && keyOf(plan);
  if (!key) return "";
  const ends = endsOf(r, plan);
  if (ends.some((end) => end.node === key)) return "";
  const inset = key.shape === "pill" ? key.h / 2 - 6 : 8;
  const right = key.x + key.w - inset - vehicle.w;
  const spots = key.shape === "pill" ? [right] : [right, key.x + inset];
  const y = key.y - vehicle.h - 1.4;
  const others = [...taken, ...ends.map((end) => end.box), ...plan.nodes.filter((n) => n !== key)];
  const isFree = (x) => x >= key.x && !others.some((o) => x < o.x + o.w + ROOM && x + vehicle.w > o.x - ROOM && y < o.y + o.h && y + vehicle.h + 1.4 > o.y);
  const x = spots.find(isFree);
  return x === undefined ? "" : `<g data-extra="focus">${vehicle.draw(r, { x, y })}</g>`;
}
