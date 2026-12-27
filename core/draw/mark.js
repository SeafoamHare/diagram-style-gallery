import { isDarkHex } from "./colour.js";
import { piecesOf } from "./line.js";
import { BUS, doubleDecker } from "./signs.js";

const ROOM = 3;
const LINE_ROOM = 6;
const FLAT_TOPS = ["box", "round", "pill"];

export const spaceOf = (points) => piecesOf(points).map(({ x, y, w, h }) => ({ x: x - LINE_ROOM, y, w: w + LINE_ROOM * 2, h }));

export function renderFocusMark(r, nodes, taken) {
  if (r.focusMark !== "bus") return "";
  const key = nodes.find((n) => n.role === "core" && FLAT_TOPS.includes(n.shape));
  if (!key) return "";
  const inset = key.shape === "pill" ? key.h / 2 - 6 : 8;
  const right = key.x + key.w - inset - BUS.w;
  const spots = key.shape === "pill" ? [right] : [right, key.x + inset];
  const y = key.y - BUS.h - 1.4;
  const others = [...taken, ...nodes.filter((n) => n !== key)];
  const isFree = (x) => x >= key.x && !others.some((o) => x < o.x + o.w + ROOM && x + BUS.w > o.x - ROOM && y < o.y + o.h && y + BUS.h > o.y);
  const x = spots.find(isFree);
  if (x === undefined) return "";
  return doubleDecker({ x, y }, { body: r.accentColor, ink: r.inkColor, glass: isDarkHex(r.accentColor) ? "#cfe3ec" : "#3d4f5c", hub: r.wallColor });
}
