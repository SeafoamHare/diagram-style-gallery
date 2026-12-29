import { FONT, escapeHtml } from "../text.js";
import { isPaint, legible } from "./colour.js";
import { inkOf, isFineLine } from "./connector.js";
import { FONT_MONO } from "./fonts.js";
import { getGlassMaskColor } from "./material.js";

const ROOM = 3;
const lettersIn = (text) => [...text].reduce((sum, ch) => sum + (ch.charCodeAt(0) > 0x2e7f ? 11.6 : 7.4), 0);
const wordsOf = (text) => text.split(/(?<=\s)|(?<=[\u2e80-\uffff])|(?=[\u2e80-\uffff])/u);

function gapsIn(row, inks) {
  const crossing = inks.filter((ink) => ink.y < row.y + row.h && ink.y + ink.h > row.y && ink.x < row.x + row.w + ROOM && ink.x + ink.w > row.x - ROOM);
  const gaps = [];
  let from = row.x;
  for (const { x, w } of [...crossing.sort((a, b) => a.x - b.x), { x: row.x + row.w + ROOM, w: 0 }]) {
    if (x - ROOM > from) gaps.push({ x: from, w: x - ROOM - from });
    from = Math.max(from, x + w + ROOM);
  }
  return gaps;
}

function shareOut(title, gaps) {
  const words = wordsOf(title);
  const parts = [];
  for (const { x, w } of gaps) {
    let text = "";
    while (words.length && lettersIn((text + words[0]).trim()) <= w) text += words.shift();
    if (text.trim()) parts.push({ x, text: text.trim() });
  }
  return words.length ? [] : parts;
}

function platesFor(r, { x, y, w, title = "" }, inks) {
  if (!title) return [];
  const plate = (at, text) => ({ x: at - 7, y: y + 8, w: Math.min(w - 16, lettersIn(text) + 14), h: 18, text });
  if (!inks.length) return [plate(x + 15, title)];
  const gaps = gapsIn({ x: x + 15, y: y + 11, w: w - 24, h: 12 }, inks);
  const roomy = gaps.find((gap) => gap.w >= lettersIn(title));
  if (roomy) return [plate(roomy.x, title)];
  const parts = shareOut(title, gaps);
  return parts.length ? parts.map((part) => plate(part.x, part.text)) : [plate(x + 15, title)];
}

export function namesOf(r, plan) {
  const inks = isFineLine(r) ? [] : (plan.edges || []).flatMap((edge) => inkOf(r, edge));
  return (plan.kind === "sequence" ? plan.groups : plan.clusters).map((group) => platesFor(r, group, inks));
}

export const renderName = (r, plates) => plates.map(({ x, y, w, h, text }) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(r.nodeRadius, 2)}" fill="${getGlassMaskColor(r)}"/>
        <text x="${x + 7}" y="${y + 13}" fill="${isPaint(r.zoneFace) ? legible(r.mutedColor, getGlassMaskColor(r)) : r.mutedColor}" font-size="${FONT.label}" font-weight="600" font-family="${FONT_MONO}" letter-spacing="0.06em">${escapeHtml(text)}</text>`).join("");
