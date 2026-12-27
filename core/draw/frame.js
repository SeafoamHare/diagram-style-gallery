import { escapeHtml, wrapText } from "../text.js";
import { blendHex } from "./colour.js";
import { FONT_MONO } from "./fonts.js";
import { bowlerHat, tactileStrip } from "./signs.js";

export const FRAME_PAD = { none: 0, line: 14, heavy: 14, double: 18, corners: 16, coordinates: 26, bezel: 22, window: 14, tactile: 12 };

function startOf({ kind, nodes, edges = [] }) {
  const pills = nodes.filter((n) => n.shape === "pill");
  if (kind === "sequence") return pills[0];
  return pills.find((n) => !edges.some((e) => e.to === n.id)) || pills.find((n) => edges.some((e) => e.from === n.id));
}

export function renderHat(r, plan) {
  const start = r.frame === "bowler" && startOf(plan);
  const isIn = (g) => start.x >= g.x && start.x < g.x + g.w && start.y >= g.y && start.y < g.y + g.h;
  return start && ![...(plan.clusters || []), ...(plan.groups || [])].some(isIn) ? bowlerHat(start, r.inkColor, blendHex(r.inkColor, r.wallColor, 0.55), r.wallColor) : "";
}

export function renderFrame(r, W, H, y, title) {
  const kind = r.frame || "none";
  const top = y + (y ? 10 : 20);
  const box = (inset, width, more = "") => `<rect x="${inset}" y="${top + inset - 20}" width="${W - inset * 2}" height="${H - top - inset * 2 + 20}" fill="none" stroke="${r.inkColor}" stroke-width="${width}"${more}/>`;
  if (kind === "line") return box(20, 1, ' stroke-opacity="0.25"');
  if (kind === "heavy") return box(20, 2);
  if (kind === "double") return box(20, 2) + box(25, 0.8);
  if (kind === "corners") {
    const [x2, y2] = [W - 20, H - 20];
    return box(20, 2) + `<polygon points="${x2 - 38},${top} ${x2},${top} ${x2},${top + 38}" fill="${r.accentColor}"/><polygon points="20,${y2 - 32} 20,${y2} 52,${y2}" fill="${r.inkColor}"/>`;
  }
  if (kind === "bezel") {
    return `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="${blendHex(r.wallColor, "#000000", 0.6)}" stroke-width="16"/>`
      + `<rect x="13" y="13" width="${W - 26}" height="${H - 26}" rx="12" fill="none" stroke="${r.trimColor}" stroke-width="1.2" stroke-opacity="0.8"/>`;
  }
  if (kind === "window") return `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="none" stroke="${blendHex(r.wallColor, r.inkColor, 0.22)}"/>`;
  if (kind === "tactile") return tactileStrip(W, H, 21, r.trimColor, r.inkColor);
  if (kind === "coordinates") {
    const foot = title ? 26 : 0;
    const [x2, y2] = [W - 20, H - 20 - foot];
    const cols = Math.max(4, Math.round((W - 40) / 240));
    const rows = Math.max(2, Math.round((y2 - top) / 160));
    const marks = [];
    const note = (tx, ty, text) => `<text x="${+tx.toFixed(1)}" y="${+ty.toFixed(1)}" fill="${r.mutedColor}" font-size="9" font-family="${FONT_MONO}" text-anchor="middle">${text}</text>`;
    for (let i = 0; i < cols; i++) {
      const at = 20 + ((x2 - 20) * (i + 0.5)) / cols;
      const edge = 20 + ((x2 - 20) * i) / cols;
      for (const ty of [top, y2 - 14]) marks.push(note(at, ty + 10.5, String.fromCharCode(65 + (i % 26))), i ? `<path d="M${+edge.toFixed(1)} ${ty}v14" stroke="${r.inkColor}" stroke-width="0.8"/>` : "");
    }
    for (let i = 0; i < rows; i++) {
      const at = top + ((y2 - top) * (i + 0.5)) / rows;
      const edge = top + ((y2 - top) * i) / rows;
      for (const tx of [20, x2 - 14]) marks.push(note(tx + 7, at + 3, i + 1), i ? `<path d="M${tx} ${+edge.toFixed(1)}h14" stroke="${r.inkColor}" stroke-width="0.8"/>` : "");
    }
    const block = foot ? `<rect x="20" y="${y2}" width="${W - 40}" height="${foot}" fill="${r.nodeSurface}" stroke="${r.inkColor}" stroke-width="1.2"/>`
      + `<path d="M${W - 210} ${y2}v${foot}M${W - 120} ${y2}v${foot}" stroke="${r.inkColor}" stroke-width="0.8"/>`
      + [[30, "TITLE", wrapText(title, 10, 0.62, W - 320)[0]], [W - 202, "SHEET", "1/1"], [W - 112, "SCALE", "NONE"]].map(([tx, k, v]) =>
        `<text x="${tx}" y="${y2 + 17}" fill="${r.mutedColor}" font-size="8" font-family="${FONT_MONO}" letter-spacing="0.08em">${k}<tspan dx="8" fill="${r.inkColor}" font-size="10" letter-spacing="0">${escapeHtml(v)}</tspan></text>`).join("") : "";
    return `<rect x="20" y="${top}" width="${W - 40}" height="${y2 - top}" fill="none" stroke="${r.inkColor}" stroke-width="1.4"/><rect x="34" y="${top + 14}" width="${W - 68}" height="${y2 - top - 28}" fill="none" stroke="${r.inkColor}" stroke-width="0.7"/>${marks.join("")}${block}`;
  }
  return "";
}
