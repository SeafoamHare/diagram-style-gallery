import { blendHex, isDarkHex } from "./colour.js";
import { piecesOf } from "./line.js";
import { BUS, TRAIN, doubleDecker, railCar } from "./signs.js";

const ROOM = 3;
const LINE_ROOM = 6;
const FLAT_TOPS = ["box", "round", "pill"];

const VEHICLES = {
  bus: { ...BUS, draw: (r, at) => doubleDecker(at, { body: r.accentColor, ink: r.inkColor, glass: isDarkHex(r.accentColor) ? "#cfe3ec" : "#3d4f5c", hub: r.wallColor }) },
  train: { ...TRAIN, draw: (r, at) => railCar(at, { body: r.nodeSurface, ink: r.inkColor, glass: blendHex(r.inkColor, r.nodeSurface, 0.3), band: r.accentColor }) },
};

export const spaceOf = (points) => piecesOf(points).map(({ x, y, w, h }) => ({ x: x - LINE_ROOM, y, w: w + LINE_ROOM * 2, h }));

export function renderFocusMark(r, nodes, taken) {
  const vehicle = VEHICLES[r.focusMark];
  if (!vehicle) return "";
  const key = nodes.find((n) => n.role === "core" && FLAT_TOPS.includes(n.shape));
  if (!key) return "";
  const inset = key.shape === "pill" ? key.h / 2 - 6 : 8;
  const right = key.x + key.w - inset - vehicle.w;
  const spots = key.shape === "pill" ? [right] : [right, key.x + inset];
  const y = key.y - vehicle.h - 1.4;
  const others = [...taken, ...nodes.filter((n) => n !== key)];
  const isFree = (x) => x >= key.x && !others.some((o) => x < o.x + o.w + ROOM && x + vehicle.w > o.x - ROOM && y < o.y + o.h && y + vehicle.h > o.y);
  const x = spots.find(isFree);
  return x === undefined ? "" : vehicle.draw(r, { x, y });
}
