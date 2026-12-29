import { FONT, escapeHtml, textWidth } from "../text.js";
import { blendHex, hexToRgbStr, isDarkHex, legible } from "./colour.js";
import { FONT_MONO } from "./fonts.js";
import { handLine, roundedPath } from "./line.js";
import { getGlassMaskColor, renderGlassPane, renderRoofs } from "./material.js";
import { namesOf, renderName } from "./names.js";

export function sequenceBody(r, p, plan, { tone, drawLink, drawNode, stops, behind }) {
  const glass = getGlassMaskColor(r);
  const ink = hexToRgbStr(r.inkColor);
  const rx = Math.min(r.nodeRadius, 2);
  const byHand = r.nodeStyle === "sketchy";
  const inside = (x, y) => plan.blocks.some((b) => x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) || plan.groups.some((g) => x > g.x && x < g.x + g.w);
  const words = (lines, x, y, fill, anchor, more = "") => lines.map((line, i) =>
    `<text x="${x}" y="${+(y + i * 15).toFixed(1)}" fill="${fill}" font-size="${FONT.label}" font-family="${FONT_MONO}" text-anchor="${anchor}"${more}>${escapeHtml(line)}</text>`).join("");

  const titles = namesOf(r, plan);
  const groups = plan.groups.map((g, i) => `${renderGlassPane(r, p, g.x, g.y, g.w, g.h)}${renderName(r, titles[i])}`).join("");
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
  return `${groups}${renderRoofs(r, plan.groups)}${behind}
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

export function flowBody(r, p, plan, { colourOf, drawLink, drawNode, stops, behind, zones = plan.clusters.map(() => ({ r, p })), marksItems = false }) {
  const zoneAt = (l) => plan.clusters.findLastIndex((c) => l.x + l.w / 2 > c.x && l.x + l.w / 2 < c.x + c.w && l.y + l.h / 2 > c.y && l.y + l.h / 2 < c.y + c.h);
  const under = (l) => (zoneAt(l) < 0 ? r.wallColor : getGlassMaskColor(zones[zoneAt(l)].r));

  const names = namesOf(r, plan);
  const paneOf = (c, i) => `${renderGlassPane(zones[i].r, zones[i].p, c.x, c.y, c.w, c.h)}${renderName(zones[i].r, names[i])}`;
  const panes = plan.clusters.map((c, i) => (!marksItems || c.id === undefined ? paneOf(c, i) : `<g data-zone="${escapeHtml(c.id)}">${paneOf(c, i)}</g>`)).join("");
  const mark = (i) => (marksItems ? ` data-edge="${i}"` : "");
  const reach = (e, i) => (marksItems ? `<path${mark(i)} d="${roundedPath(e.points, 8)}" fill="none" stroke="transparent" stroke-width="14"/>` : "");
  const labels = plan.edges.map((e, i) => [e.label, colourOf(e), i]).filter(([l]) => l).map(([l, color, i]) =>
    `<rect${mark(i)} x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" rx="${Math.min(r.nodeRadius, 2)}" fill="${under(l)}"/>` +
    `<text${mark(i)} x="${l.x + l.w / 2}" y="${l.y + 13}" fill="${legible(color, under(l))}" font-size="${FONT.label}" font-family="${FONT_MONO}" text-anchor="middle">${escapeHtml(l.text)}</text>`
  ).join("\n        ");
  return `${panes}${renderRoofs(r, plan.clusters, (c) => zones[plan.clusters.indexOf(c)].r)}${behind}
        <g data-layer="connectors" style="cursor:pointer">
          ${plan.edges.map((e, i) => drawLink(e) + reach(e, i)).join("\n          ")}
        </g>
        ${labels}
        ${plan.nodes.map(drawNode).join("")}${stops(plan.edges)}`;
}
