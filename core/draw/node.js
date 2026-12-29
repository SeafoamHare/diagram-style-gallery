import { CYL_RY, HEX_INSET } from "../layout/shape.js";
import { FONT, LINE, escapeHtml } from "../text.js";
import { blendHex, fillStyleOf, hexToRgbStr, isDarkHex, legible, onSolid, solidFace } from "./colour.js";
import { FACES } from "./faces.js";
import { FONT_MONO, FONT_SANS } from "./fonts.js";
import { handLine, handOutline } from "./line.js";
import { onFace } from "./looks.js";
import { balcony, enamelRim, stationBand } from "./signs.js";

function renderTextBlock({ x, y, w, h, titleLines, subLines }, titleFill, subFill, bodyFont) {
  const cx = x + w / 2;
  let top = y + (h - titleLines.length * LINE.title - subLines.length * LINE.sub) / 2;
  const out = [];
  for (const line of titleLines) {
    out.push(`<text x="${cx}" y="${+(top + LINE.title * 0.72).toFixed(1)}" fill="${titleFill}" font-size="${FONT.title}" font-weight="600" font-family="${bodyFont}" text-anchor="middle">${escapeHtml(line)}</text>`);
    top += LINE.title;
  }
  for (const line of subLines) {
    out.push(`<text x="${cx}" y="${+(top + LINE.sub * 0.76).toFixed(1)}" fill="${subFill}" font-size="${FONT.sub}" font-family="${FONT_MONO}" text-anchor="middle">${escapeHtml(line)}</text>`);
    top += LINE.sub;
  }
  return out.join("");
}

export const OUTLINE = { interchange: 2.8, "station-sign": 1.4, balcony: 1.2, "subway-sign": 1.2, peranakan: 1.4, stepped: 1.4, "neon-sign": 1.8, "palace-gate": 1.4, lattice: 1.4, surf: 1.4, "boba-cup": 1.4 };
export const PLAQUE_RIM = 3.6;

const nodeRef = (n) => (n && n.id !== undefined ? ` data-node="${escapeHtml(n.id)}"` : "");

export function renderNodeBox(r, p, opts) {
  const { x, y, w, h, kind, tag, title, sub } = opts;
  const wantedRx = opts.rxOverride !== undefined ? opts.rxOverride : r.nodeRadius;
  const face = FACES[r.nodeStyle];
  const sharpest = r.nodeStyle === "balcony" ? 0 : face?.corner ?? Infinity;
  const rx = wantedRx < 16 ? Math.min(wantedRx, sharpest) : wantedRx;
  const inkRgb = hexToRgbStr(r.inkColor);
  const accRgb = hexToRgbStr(r.accentColor);
  const fxAttr = r.shadowMode !== "none" ? ` filter="url(#${p}-node-fx)"` : "";
  const byHand = r.nodeStyle === "sketchy";
  const sw = r.strokeWeight >= 1.6 ? 1.5 : 1.05;
  const heroSw = Math.max(1.2, sw + 0.25);

  const isHero = kind === "hero";
  const fillStyle = fillStyleOf(r);
  const solid = solidFace(r, kind);
  const isDashed = kind === "opt" || kind === "sandbox";

  let fill = r.nodeSurface;
  let stroke = r.inkColor;
  let dash = "";
  let strokeW = sw;

  if (kind === "hero") {
    fill = fillStyle === "wood-core" ? `url(#${p}-wood-grain)` : r.nodeHeroFill;
    stroke = r.accentColor;
    strokeW = heroSw;
  } else if (kind === "sandbox") {
    fill = blendHex(r.nodeSurface, r.accentColor, isDarkHex(r.nodeSurface) ? 0.12 : 0.06);
    stroke = `rgba(${accRgb},0.62)`;
    dash = ' stroke-dasharray="4,4"';
    strokeW = Math.max(1.1, sw);
  } else if (kind === "input") {
    fill = r.nodeSecondary;
    stroke = r.mutedColor;
  } else if (kind === "ext") {
    fill = blendHex(r.nodeSurface, r.nodeSecondary, 0.55);
    stroke = `rgba(${inkRgb},0.42)`;
  } else if (kind === "opt") {
    fill = r.nodeSecondary;
    stroke = `rgba(${inkRgb},0.36)`;
    dash = ' stroke-dasharray="4,3"';
  } else if (kind === "store") {
    fill = blendHex(r.nodeSecondary, r.wallColor, 0.28);
    stroke = r.mutedColor;
  }
  if (solid) fill = solid;
  if (solid || fillStyle === "color-block") stroke = r.inkColor;
  if (fillStyle === "color-block") strokeW = Math.max(sw, r.strokeWeight);
  if (OUTLINE[r.nodeStyle]) strokeW = isDashed ? Math.min(2, OUTLINE[r.nodeStyle]) : OUTLINE[r.nodeStyle];
  if (r.nodeStyle === "interchange" && kind === "input") stroke = r.inkColor;
  if (r.nodeStyle === "balcony" && isHero) [stroke, strokeW] = [r.trimColor, PLAQUE_RIM];
  if (face?.edge && !isDashed) stroke = face.edge(r, isHero);
  const { face: painted, line } = opts.paint || {};
  if (painted) fill = painted;
  if (line) stroke = line;

  const rev = painted ? onFace(r, painted) : solid && onSolid(solid);
  const accented = kind === "hero" || kind === "sandbox";
  const titleFill = rev ? rev.title : r.inkColor;
  const subFill = rev ? rev.sub : r.mutedColor;
  const tagFill = rev ? rev.tag : accented ? legible(r.accentColor, /^#/.test(fill) ? fill : r.nodeHeroFill) : r.mutedColor;
  const tagStroke = rev ? rev.line : accented ? `rgba(${accRgb},0.50)` : `rgba(${inkRgb},0.28)`;

  let trim = "";
  let lift = 0;
  const isTight = tag && h <= 56;
  const isPill = rx >= 16;
  const [ry, hx] = [CYL_RY, HEX_INSET];
  let outline = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"`;
  let lid = "";
  if (opts.shape === "store") {
    outline = `<path d="M${x} ${y + ry}A${w / 2} ${ry} 0 0 1 ${x + w} ${y + ry}V${y + h - ry}A${w / 2} ${ry} 0 0 1 ${x} ${y + h - ry}Z"`;
    lid = `<path d="M${x} ${y + ry}A${w / 2} ${ry} 0 0 0 ${x + w} ${y + ry}" fill="none" stroke="${stroke}" stroke-width="${strokeW}"${dash}/>`;
  } else if (opts.shape === "hex") {
    outline = `<polygon points="${x + hx},${y} ${x + w - hx},${y} ${x + w},${y + h / 2} ${x + w - hx},${y + h} ${x + hx},${y + h} ${x},${y + h / 2}"`;
  } else if (face && !isDashed) {
    const look = { r, ink: titleFill, stroke, rx: Math.min(rx, h / 2), isHero, isTight, tag };
    if (isPill) trim = face.pill?.(opts, look) ?? "";
    else ({ svg: trim, lift } = face.trim(opts, look));
    if (!isPill && face.outline) outline = `<path d="${face.outline(opts)}"`;
  } else if (!isPill && !isDashed) {
    if (r.nodeStyle === "gallery") {
      if (isHero) {
        const matCol = `rgba(${accRgb},0.28)`;
        trim =
          `<line x1="${x + 4}" y1="${y + 4}" x2="${x + w - 4}" y2="${y + 4}" stroke="${matCol}" stroke-width="0.7"/>` +
          `<line x1="${x + 4}" y1="${y + h - 4}" x2="${x + w - 4}" y2="${y + h - 4}" stroke="${matCol}" stroke-width="0.7"/>` +
          `<line x1="${x + 4}" y1="${y + 4}" x2="${x + 4}" y2="${y + h - 4}" stroke="${matCol}" stroke-width="0.7"/>` +
          `<line x1="${x + w - 4}" y1="${y + 4}" x2="${x + w - 4}" y2="${y + h - 4}" stroke="${matCol}" stroke-width="0.7"/>` +
          `<line x1="${x + 1}" y1="${y + h - 1.2}" x2="${x + w - 1}" y2="${y + h - 1.2}" stroke="${r.accentColor}" stroke-width="2"/>`;
      } else {
        trim =
          `<line x1="${x + 1}" y1="${y + 1}" x2="${x + w - 1}" y2="${y + 1}" stroke="rgba(255,255,255,${isDarkHex(r.nodeSurface) ? "0.14" : "0.82"})" stroke-width="0.8"/>` +
          `<line x1="${x + 1}" y1="${y + h - 1.2}" x2="${x + w - 1}" y2="${y + h - 1.2}" stroke="${r.trimColor}" stroke-width="1.8"/>`;
      }
    } else if (r.nodeStyle === "shelf") {
      const shelfCol = isHero ? r.accentColor : r.trimColor;
      trim = `<line x1="${x + 1}" y1="${y + h - 1.4}" x2="${x + w - 1}" y2="${y + h - 1.4}" stroke="${shelfCol}" stroke-width="2.4"/>`;
    } else if (r.nodeStyle === "stripe" || r.nodeStyle === "wood-core") {
      if (isHero || kind === "primary" || kind === "input") {
        const barCol = isHero ? r.accentColor : (kind === "input" ? r.linkColor : r.trimColor);
        trim = `<line x1="${x + 2.5}" y1="${y + 1}" x2="${x + 2.5}" y2="${y + h - 1}" stroke="${barCol}" stroke-width="4.5"/>`;
      }
    } else if (r.nodeStyle === "station-sign") {
      const inset = Math.max(0.7, rx * 0.6);
      const [strip, spot] = isHero && rev ? [rev.title, r.inkColor] : [r.accentColor, rev ? rev.title : r.inkColor];
      const thick = isTight ? 4 : 7;
      trim = stationBand({ x: x + inset, y: y + h - thick - 3.5, w: w - inset - 4 }, thick, strip, spot);
      lift = tag && !isTight && h < 90 ? 8 : 5;
    } else if (r.nodeStyle === "balcony" && isHero) {
      trim = enamelRim(opts, titleFill, !tag);
      lift = isTight ? 4 : 0;
    } else if (r.nodeStyle === "balcony") {
      trim = balcony(opts, isTight ? 5 : 9, { stone: r.nodeSecondary, moulding: r.mutedColor, iron: r.inkColor });
      lift = tag && !isTight && h < 90 ? 7 : 4;
    }
  }
  if (r.nodeStyle === "balcony" && isPill && !isHero && !isDashed) {
    trim = `<rect x="${x + 3.5}" y="${y + 3.5}" width="${w - 7}" height="${h - 7}" rx="${Math.max(0, rx - 3.5)}" fill="none" stroke="${stroke}" stroke-width="0.7"/>`;
  }

  const bodyFont = r.titleFont === "mono" ? FONT_MONO : FONT_SANS;
  const cx = x + w / 2;
  let textMarkup = "";
  if (opts.titleLines) {
    textMarkup = renderTextBlock({ ...opts, y: y + (lid ? ry : 0) - lift }, titleFill, subFill, bodyFont);
  } else if (tag) {
    const tagW = Math.max(28, tag.length * 5.6 + 10);
    const tagY = h <= 56 ? y + 4 : y + 8;
    textMarkup += `<rect x="${x + 8}" y="${tagY}" width="${tagW}" height="12" rx="${Math.min(rx, 2)}" fill="transparent" stroke="${tagStroke}" stroke-width="0.8"/>`;
    textMarkup += `<text x="${x + 8 + tagW / 2}" y="${tagY + 9}" fill="${tagFill}" font-size="7" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.08em">${tag}</text>`;
  }

  if (opts.titleLines) {
  } else if (sub) {
    const titleY = (tag ? (h >= 90 ? y + 48 : h <= 56 ? y + 32 : y + 40) : (y + h / 2 - 2)) - lift;
    const subY = titleY + (h >= 90 ? 20 : h <= 56 ? 14 : 16);
    textMarkup += `<text x="${cx}" y="${titleY}" fill="${titleFill}" font-size="12" font-weight="600" font-family="${bodyFont}" text-anchor="middle">${title}</text>`;
    textMarkup += `<text x="${cx}" y="${subY}" fill="${subFill}" font-size="9" font-family="${FONT_MONO}" text-anchor="middle">${sub}</text>`;
  } else {
    textMarkup += `<text x="${cx}" y="${y + h / 2 + 4 - lift}" fill="${titleFill}" font-size="12" font-weight="600" font-family="${bodyFont}" text-anchor="middle">${title}</text>`;
  }

  return `
        <g data-layer="nodes"${nodeRef(opts)} style="cursor:pointer">
          ${outline} fill="${r.wallColor}"${fxAttr}/>
          ${byHand
          ? `${outline} fill="${fill}"/>${isHero ? `${outline} fill="url(#${p}-hatch)"/>` : ""}<path d="${handOutline(opts, rx, ry, hx)}" fill="none" stroke="${stroke}" stroke-width="${strokeW}" stroke-linecap="round"${dash}/>`
          : `${outline} fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}"${dash}/>`}
          ${lid}${trim}
          ${textMarkup}
        </g>`;
}

export function renderDiamond(r, p, cx, cy, rxHalf, ryHalf, label, isHero, block) {
  const pts = `${cx},${cy - ryHalf} ${cx + rxHalf},${cy} ${cx},${cy + ryHalf} ${cx - rxHalf},${cy}`;
  const fxAttr = r.shadowMode !== "none" ? ` filter="url(#${p}-node-fx)"` : "";
  const fillStyle = fillStyleOf(r);
  const solid = solidFace(r, isHero || fillStyle === "solid-hero" ? "hero" : "sandbox");
  const fill = block?.paint?.face || (solid || isHero
    ? solid || (fillStyle === "wood-core" ? `url(#${p}-wood-grain)` : r.nodeHeroFill)
    : r.nodeSurface);
  const isPlaque = r.nodeStyle === "balcony" && isHero;
  const face = FACES[r.nodeStyle];
  const { face: painted, line } = block?.paint || {};
  const stroke = line || (isPlaque ? r.trimColor : face?.edge ? face.edge(r, isHero) : isHero && !solid ? r.accentColor : r.inkColor);
  const onIt = painted ? onFace(r, painted) : solid && onSolid(solid);
  const txtFill = onIt ? onIt.title : r.inkColor;
  const sw = isPlaque ? PLAQUE_RIM : OUTLINE[r.nodeStyle] || (isHero ? Math.max(1.2, r.strokeWeight + 0.15) : Math.max(1, r.strokeWeight));
  const rim = face ? face.rim(r, { ink: txtFill, stroke, isHero }) : r.nodeStyle === "balcony" ? (isHero ? txtFill : stroke) : "";
  const inner = rim ? `<polygon points="${cx},${cy - ryHalf + 5} ${cx + rxHalf - 10},${cy} ${cx},${cy + ryHalf - 5} ${cx - rxHalf + 10},${cy}" fill="none" stroke="${rim}" stroke-width="${face ? 1.1 : 0.8}"/>` : "";
  const bodyFont = r.titleFont === "mono" ? FONT_MONO : FONT_SANS;

  return `
        <g data-layer="nodes"${nodeRef(block)} style="cursor:pointer">
          <polygon points="${pts}" fill="${r.wallColor}"${fxAttr}/>
          ${r.nodeStyle === "sketchy"
          ? `<polygon points="${pts}" fill="${fill}"/>${isHero ? `<polygon points="${pts}" fill="url(#${p}-hatch)"/>` : ""}<path d="${handLine([[cx, cy - ryHalf], [cx + rxHalf, cy], [cx, cy + ryHalf], [cx - rxHalf, cy]], true, cx * 7 + cy * 13)}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>`
          : `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>${inner}`}
          ${block
          ? renderTextBlock(block, txtFill, painted ? onIt.sub : solid ? txtFill : r.mutedColor, bodyFont)
          : `<text x="${cx}" y="${cy + 4}" fill="${txtFill}" font-size="12" font-weight="600" font-family="${bodyFont}" text-anchor="middle">${label}</text>`}
        </g>`;
}
