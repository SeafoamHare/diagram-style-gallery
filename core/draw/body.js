import { FONT, escapeHtml, textWidth } from "../text.js";
import { blendHex, hexToRgbStr, isDarkHex, legible } from "./colour.js";
import { isFineLine } from "./connector.js";
import { endsOf } from "./ends.js";
import { FONT_MONO } from "./fonts.js";
import { handLine } from "./line.js";
import { renderFocusMark, spaceOf } from "./mark.js";
import { getGlassMaskColor, renderGlassPane, renderRoofs } from "./material.js";

const plateOf = ({ x, y, w, title }) => ({ x: x + 8, y: y + 8, w: Math.min(w - 16, [...title].reduce((a, ch) => a + (ch.charCodeAt(0) > 0x2e7f ? 11.6 : 7.4), 0) + 14), h: 18 });
const platesOf = (groups) => groups.filter((g) => g.title).map(plateOf);
const endBoxes = (r, plan) => endsOf(r, plan).map((end) => end.box);

function zoneName(r, x, y, w, name) {
  const plate = plateOf({ x, y, w, title: name });
  return `<rect x="${plate.x}" y="${plate.y}" width="${plate.w}" height="${plate.h}" rx="${Math.min(r.nodeRadius, 2)}" fill="${getGlassMaskColor(r)}"/>
        <text x="${x + 15}" y="${y + 21}" fill="${r.mutedColor}" font-size="${FONT.label}" font-weight="600" font-family="${FONT_MONO}" letter-spacing="0.06em">${escapeHtml(name)}</text>`;
}

export function sequenceBody(r, p, plan, { tone, drawLink, drawNode, stops }) {
  const glass = getGlassMaskColor(r);
  const ink = hexToRgbStr(r.inkColor);
  const rx = Math.min(r.nodeRadius, 2);
  const byHand = r.nodeStyle === "sketchy";
  const inside = (x, y) => plan.blocks.some((b) => x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) || plan.groups.some((g) => x > g.x && x < g.x + g.w);
  const words = (lines, x, y, fill, anchor, more = "") => lines.map((line, i) =>
    `<text x="${x}" y="${+(y + i * 15).toFixed(1)}" fill="${fill}" font-size="${FONT.label}" font-family="${FONT_MONO}" text-anchor="${anchor}"${more}>${escapeHtml(line)}</text>`).join("");

  const groups = plan.groups.map((g) => `${renderGlassPane(r, p, g.x, g.y, g.w, g.h)}${g.title ? zoneName(r, g.x, g.y, g.w, g.title) : ""}`).join("");
  const lifelines = plan.lifelines.map((l) => `<path d="M${l.x} ${l.y1}V${l.y2}" stroke="rgba(${ink},0.34)" stroke-width="1" stroke-dasharray="3,3"/>`
    + (l.cut ? `<path d="M${l.x - 6} ${l.y2 - 6}l12 12m0-12l-12 12" stroke="${r.inkColor}" stroke-width="1.4"/>` : "")).join("");
  const blocks = plan.blocks.map((b) => renderGlassPane(r, p, b.x, b.y, b.w, b.h)).join("");
  const names = plan.blocks.filter((b) => b.kind !== "rect").map((b) => {
    const plate = (x, y, text) => (text ? `<rect x="${x - 4}" y="${y - 12}" width="${+(textWidth(text, FONT.label, 0.6) + 8).toFixed(1)}" height="16" fill="${glass}"/>${words([text], x, y, r.inkColor, "start", ' font-weight="500"')}` : "");
    return `<rect x="${b.x}" y="${b.y}" width="${+b.tab.toFixed(1)}" height="18" rx="${rx}" fill="${r.nodeSurface}" stroke="rgba(${ink},0.45)" stroke-width="1"/>
        <text x="${+(b.x + b.tab / 2).toFixed(1)}" y="${b.y + 12.5}" fill="${r.mutedColor}" font-size="9" font-weight="600" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.1em">${b.kind.toUpperCase()}</text>
        ${plate(+(b.x + b.tab + 10).toFixed(1), b.y + 13, b.label)}
        ${b.parts.map((q) => `<path d="M${b.x + 6} ${q.y}H${+(b.x + b.w - 6).toFixed(1)}" stroke="rgba(${ink},0.34)" stroke-width="1" stroke-dasharray="5,4"/>${plate(b.x + 14, q.y + 16, q.label)}`).join("")}`;
  }).join("\n        ");
  const barFill = blendHex(r.nodeSecondary, r.wallColor, 0.28);
  const bars = plan.bars.map((b) => `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${rx}" fill="${barFill}" stroke="${r.mutedColor}" stroke-width="0.9"/>`).join("");
  const labels = plan.messages.filter((m) => m.label).map(({ kind, lines, label: l }) => {
    const under = inside(l.x + l.w / 2, l.y + l.h / 2) ? glass : r.wallColor;
    return `<rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" rx="${rx}" fill="${under}"/>${words(lines, +(l.start ? l.x + 4 : l.x + l.w / 2).toFixed(1), l.y + 11.5, legible(tone[kind][1], under), l.start ? "start" : "middle")}`;
  }).join("\n        ");
  const paper = isDarkHex(r.wallColor) ? blendHex(r.nodeSurface, r.accentColor, 0.18) : blendHex(r.nodeSurface, r.accentColor, 0.1);
  const notes = plan.notes.map((n) => {
    const face = `<path d="M${n.x} ${n.y}h${+(n.w - 10).toFixed(1)}l10 10v${n.h - 10}h${-n.w}z" fill="${paper}"`;
    const edge = byHand
      ? `${face}/><path d="${handLine([[n.x, n.y], [n.x + n.w - 10, n.y], [n.x + n.w, n.y + 10], [n.x + n.w, n.y + n.h], [n.x, n.y + n.h]], true, n.x + n.y)}" fill="none" stroke="${r.mutedColor}" stroke-width="1"/>`
      : `${face} stroke="${r.mutedColor}" stroke-width="0.9"/>`;
    return `${edge}<path d="M${+(n.x + n.w - 10).toFixed(1)} ${n.y}v10h10" fill="none" stroke="${r.mutedColor}" stroke-width="0.9"/>${words(n.lines, +(n.x + n.w / 2).toFixed(1), n.y + 18, legible(r.inkColor, paper), "middle")}`;
  }).join("");
  return `${groups}${renderRoofs(r, plan.groups)}${renderFocusMark(r, plan.nodes, [...platesOf(plan.groups), ...endBoxes(r, plan)])}
        ${blocks}
        ${lifelines}
        ${bars}
        ${names}
        ${labels}
        <g data-layer="connectors" style="cursor:pointer">
          ${plan.messages.map(drawLink).join("\n          ")}${stops(plan.messages)}
        </g>
        ${notes}
        ${plan.nodes.map(drawNode).join("")}
        ${plan.foot.map(({ id, ...n }) => drawNode(n)).join("")}`;
}

export function flowBody(r, p, plan, { colourOf, drawLink, drawNode, stops }) {
  const maskGlass = getGlassMaskColor(r);
  const inGlass = (l) => plan.clusters.some((c) => l.x + l.w / 2 > c.x && l.x + l.w / 2 < c.x + c.w && l.y + l.h / 2 > c.y && l.y + l.h / 2 < c.y + c.h);

  const nameOf = (c) => (c.title ? zoneName(r, c.x, c.y, c.w, c.title) : "");
  const zones = plan.clusters.map((c) => `${renderGlassPane(r, p, c.x, c.y, c.w, c.h)}${isFineLine(r) ? nameOf(c) : ""}`).join("");
  const namesOnTop = isFineLine(r) ? "" : plan.clusters.map(nameOf).join("");
  const labels = plan.edges.filter((e) => e.label).map((e) => [e.label, colourOf(e)]).map(([l, color]) =>
    `<rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" rx="${Math.min(r.nodeRadius, 2)}" fill="${inGlass(l) ? maskGlass : r.wallColor}"/>` +
    `<text x="${l.x + l.w / 2}" y="${l.y + 13}" fill="${legible(color, inGlass(l) ? maskGlass : r.wallColor)}" font-size="${FONT.label}" font-family="${FONT_MONO}" text-anchor="middle">${escapeHtml(l.text)}</text>`
  ).join("\n        ");
  const taken = [...platesOf(plan.clusters), ...endBoxes(r, plan), ...plan.edges.flatMap((e) => [...spaceOf(e.points), ...(e.label ? [e.label] : [])])];
  return `${zones}${renderRoofs(r, plan.clusters)}${renderFocusMark(r, plan.nodes, taken)}
        <g data-layer="connectors" style="cursor:pointer">
          ${plan.edges.map(drawLink).join("\n          ")}
        </g>
        ${namesOnTop}${labels}
        ${plan.nodes.map(drawNode).join("")}${stops(plan.edges)}`;
}
