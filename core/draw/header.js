import { escapeHtml, textWidth, wrapText } from "../text.js";
import { BOARDS, lanternString, sailShells, starBand, waveLine } from "./boards.js";
import { blendHex, legible, onSolid } from "./colour.js";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "./fonts.js";
import { enamelRim, nameplateRim, stationBand } from "./signs.js";

export function renderHeader(r, W, title, x = { none: 36, bezel: 38, tactile: 36 }[r.frame || "none"] || 20) {
  const kind = r.headerBar || "rule";
  const w = W - x * 2;
  const font = r.titleFont === "serif" ? FONT_SERIF : r.titleFont === "mono" ? FONT_MONO : FONT_SANS;
  const bold = ["poster", "shapes", "primaries", "tags", "window", "nameplate", "platform", "enamel", ...Object.keys(BOARDS)].includes(kind);
  const weight = r.titleFont === "serif" ? 400 : bold ? 700 : 500;
  const em = r.titleFont === "mono" ? 0.62 : bold ? 0.6 : 0.58;
  const rect = (rx, ry, rw, rh, fill, more = "") => `<rect x="${+rx.toFixed(1)}" y="${ry}" width="${+rw.toFixed(1)}" height="${rh}" fill="${fill}"${more}/>`;
  const write = (lines, tx, first, fill, size = 24) => lines.map((line, i) =>
    `<text x="${tx}" y="${first + i * 30}" fill="${fill}" font-size="${size}" font-weight="${weight}" font-family="${font}">${escapeHtml(line)}</text>`).join("");
  const wrap = (room) => (title ? wrapText(title, 24, em, w - room) : []);
  const wrapEvenly = (room) => {
    const lines = wrap(room);
    const fits = (width) => wrapText(title, 24, em, width).length === lines.length;
    let width = w - room;
    if (lines.length > 1) while (width > 48 && fits(width - 12)) width -= 12;
    return lines.length > 1 ? wrapText(title, 24, em, width) : lines;
  };
  const widest = (lines) => Math.max(...lines.map((line) => textWidth(line, 24, em)));
  const sizeOf = (lines, room) => Math.max(9, Math.min(24, Math.floor((24 * (w - room)) / widest(lines))));

  if (kind === "poster") {
    const lines = wrap(76);
    const h = lines.length ? lines.length * 30 + 30 : 28;
    const mark = lines.length ? 22 : 10;
    return {
      height: 20 + h + 5,
      svg: rect(x, 20, w, h, r.inkColor) + rect(x, 20 + h, w, 5, r.accentColor) + rect(x + 18, 20 + (h - mark) / 2, mark, mark, r.accentColor) + write(lines, x + 56, 59, r.wallColor),
    };
  }
  if (kind === "window") {
    const bar = blendHex(r.wallColor, r.inkColor, 0.07);
    const line = blendHex(r.wallColor, r.inkColor, 0.16);
    const lines = wrap(34);
    const dots = [r.accentColor, blendHex(r.wallColor, r.inkColor, 0.3), blendHex(r.wallColor, r.inkColor, 0.3)]
      .map((c, i) => `<circle cx="${20 + i * 17}" cy="17" r="5" fill="${c}"/>`).join("");
    return {
      height: 34 + (lines.length ? lines.length * 30 + 22 : 0),
      svg: rect(0, 0, W, 34, bar) + rect(0, 33, W, 1, line) + dots
        + (lines.length ? `<text x="${x}" y="78" fill="${r.accentColor}" font-size="24" font-weight="700" font-family="${FONT_MONO}">$</text>${write(lines, x + 26, 78, r.inkColor)}` : ""),
    };
  }

  if (kind === "platform") {
    const lines = wrapEvenly(40);
    if (!lines.length) return { height: 0, svg: "" };
    const h = lines.length * 30 + 42;
    const middle = x + w / 2;
    const size = sizeOf(lines, 40);
    const isSpaced = lines.length === 1 && widest(lines) + title.length * 1.44 <= w - 40;
    const names = lines.map((line, i) => `<text x="${middle}" y="${52 + i * 30}" fill="${r.inkColor}" font-size="${size}" font-weight="${weight}" font-family="${font}" text-anchor="middle" letter-spacing="${isSpaced ? "0.06em" : 0}">${escapeHtml(line)}</text>`).join("");
    return {
      height: 20 + h,
      svg: rect(x + 0.8, 20, w - 1.6, h, r.nodeSurface, ` rx="2" stroke="${r.inkColor}" stroke-width="1.6"`) + stationBand({ x: x + 1.6, y: 20 + h - 21, w: w - 13 }, 14, r.accentColor, r.inkColor) + names,
    };
  }
  if (kind === "nameplate" || kind === "enamel") {
    const lines = wrapEvenly(64);
    if (!lines.length) return { height: 0, svg: "" };
    const plate = { x: x + 1.8, y: 22, w: Math.min(w - 3.6, widest(lines) + 60), h: lines.length * 30 + 26 };
    const [face, edge, ink] = kind === "enamel" ? [r.accentColor, r.trimColor, onSolid(r.accentColor).title] : [r.nodeSurface, r.inkColor, r.inkColor];
    return {
      height: 22 + plate.h + 2,
      svg: rect(plate.x, plate.y, plate.w, plate.h, face, ` stroke="${edge}" stroke-width="${kind === "enamel" ? 3.6 : 1.2}"${kind === "enamel" ? ' rx="2"' : ""}`)
        + (kind === "enamel" ? enamelRim(plate, ink) : nameplateRim(plate, r.inkColor))
        + write(lines, +(plate.x + plate.w / 2).toFixed(1), 59, ink, sizeOf(lines, 64)).replaceAll("<text ", '<text text-anchor="middle" '),
    };
  }

  if (BOARDS[kind]) {
    const { room, draw, isEven } = BOARDS[kind];
    const lines = isEven ? wrapEvenly(room) : wrap(room);
    if (!lines.length) return { height: 0, svg: "" };
    const size = sizeOf(lines, room);
    return draw(r, { x, w }, {
      rows: lines.length,
      wide: Math.min(widest(lines), w - room),
      at: (tx, first, fill, anchor = "middle") => write(lines, +tx.toFixed(1), first, fill, size).replaceAll("<text ", `<text text-anchor="${anchor}" `),
    });
  }

  const right = x + w;
  const mark = {
    seal: () => {
      const sign = [...(title || "圖")].find((ch) => /[\p{L}\p{N}]/u.test(ch)) || "圖";
      return [46, `<rect x="${right - 35}" y="25" width="34" height="34" rx="2" fill="none" stroke="${r.accentColor}" stroke-width="2"/>`
        + `<text x="${right - 18}" y="48" fill="${legible(r.accentColor, r.wallColor)}" font-size="17" font-weight="600" font-family="'Noto Serif TC', 'Noto Serif', serif" text-anchor="middle">${escapeHtml(sign.toUpperCase())}</text>`];
    },
    shapes: () => [86, `<circle cx="${right - 65}" cy="43" r="9" fill="${r.accentColor}" stroke="${r.inkColor}" stroke-width="1.5"/>`
      + rect(right - 48, 34, 18, 18, r.linkColor, ` stroke="${r.inkColor}" stroke-width="1.5"`)
      + `<polygon points="${right - 11},33 ${right},53 ${right - 22},53" fill="${r.trimColor}"/>`],
    dots: () => [60, [r.accentColor, r.linkColor, r.inkColor].map((c, i) => `<circle cx="${right - 37 + i * 16}" cy="43" r="4.6" fill="${c}"/>`).join("")],
    sails: () => [96, sailShells(r, right, 55)],
    tags: () => [92, [r.accentColor, r.trimColor, r.inkColor].map((c, i) => rect(right - 82 + i * 28, 37, 26, 12, c, ' rx="2"')).join("")],
  }[kind];
  if (mark) {
    const [room, svg] = mark();
    const lines = wrap(room);
    const bottom = 52 + Math.max(0, lines.length - 1) * 30 + 16;
    const under = kind === "sails" ? waveLine(r, x, bottom - 4, w) : kind === "shapes" ? rect(x, bottom, w, 2, r.inkColor) : kind === "dots" ? rect(x, bottom, w, 1, r.inkColor, ' fill-opacity="0.2"') : "";
    const over = kind === "tags" ? rect(x, 16, w, 5, r.inkColor) : "";
    return { height: bottom + (under ? 2 : 0), svg: over + svg + under + write(lines, x, 52, r.inkColor) };
  }

  const lines = wrap(0);
  const bars = {
    none: [0, () => ""],
    rule: [2, () => rect(x, 24, w, 2, r.inkColor)],
    fluted: [8, () => {
      const ribs = [];
      for (let i = 5; i < w; i += 6) ribs.push(`M${+(x + i).toFixed(1)} 24v8`);
      return rect(x, 24, w, 8, blendHex(r.wallColor, "#ffffff", 0.6)) + `<path d="${ribs.join("")}" stroke="${r.inkColor}" stroke-opacity="0.28" stroke-width="1"/>` + rect(x, 23, w, 2, r.inkColor) + rect(x, 32, w, 1, r.inkColor);
    }],
    bronze: [7, () => rect(x, 24, w * 0.3 - 1.5, 7, r.accentColor) + rect(x + w * 0.3 + 1.5, 24, w * 0.7 - 1.5, 7, r.glassColor, ` fill-opacity="0.55" stroke="${r.glassBorderColor}" stroke-opacity="0.45"`)],
    triad: [7, () => rect(x, 24, w * 0.22 - 2, 7, r.accentColor) + rect(x + w * 0.22 + 1, 24, w * 0.22 - 2, 7, r.glassColor, ` fill-opacity="0.8" stroke="${r.glassBorderColor}" stroke-opacity="0.4"`) + rect(x + w * 0.44 + 2, 24, w * 0.56 - 2, 7, r.mutedColor, ' fill-opacity="0.55"')],
    primaries: [12, () => {
      const parts = [[0, 3, r.accentColor], [3, 1.6, r.trimColor], [4.6, 2.2, r.linkColor], [6.8, 5, r.nodeSurface]];
      return parts.map(([at, size, fill]) => rect(x + (w * at) / 11.8, 22, (w * size) / 11.8, 12, fill, ` stroke="${r.inkColor}" stroke-width="2"`)).join("");
    }],
    "light-slit": [3, () => rect(x, 24, w * 0.6, 3, r.inkColor) + rect(x + w * 0.6, 24, 44, 3, r.lightColor) + rect(x + w * 0.6 + 44, 24, w * 0.4 - 44, 3, r.inkColor)],
    wood: [9, () => {
      const slats = [];
      for (let i = 0; i < w - 4; i += 11) slats.push(`M${+(x + i + 2.5).toFixed(1)} 24v8`);
      return rect(x, 24, w, 8, r.accentColor, ' fill-opacity="0.16"') + `<path d="${slats.join("")}" stroke="${r.accentColor}" stroke-width="5"/>` + rect(x, 32, w, 1.5, r.accentColor);
    }],
    lanterns: [21, () => lanternString(r, x, 16, w)],
    stars: [15, () => starBand(r, x, 24, w, 15)],
    clear: [6, () => rect(x, 24, w, 5, r.accentColor, ' fill-opacity="0.2"') + rect(x + w * 0.3, 24, w * 0.25, 5, "#ffffff", ' fill-opacity="0.75"') + rect(x, 29, w, 1.5, r.accentColor)],
  };
  const [thick, draw] = bars[kind] || bars.rule;
  if (!lines.length) return { height: thick ? 24 + thick : 0, svg: draw() };
  const first = thick ? 24 + thick + 32 : 52;
  return { height: first + (lines.length - 1) * 30 + 16, svg: draw() + write(lines, x, first, r.inkColor) };
}

export function renderTitleStrip(r, title) {
  const { height, svg } = renderHeader(r, 960, title, 0);
  return `<svg viewBox="0 0 960 ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(title)}">${svg}</svg>`;
}
