import { MATERIALS } from "../style/generated.js";
import { FACE_COLOURS, blendHex, clamp, fillStyleOf, hexToRgbStr, isDarkHex, isPaint } from "./colour.js";
import { CORNERS, arcade, garden, harbourBridge, mosaic, palaceWall, rug, scaffold, stoneGate } from "./grounds.js";
import { glassArches, railing } from "./signs.js";
import { isSkyline } from "./skyline.js";

const hasTexture = (r) => r.wallTexture !== "none" && !isSkyline(r.wallTexture);

export function renderWall(r, p) {
  return `<rect width="100%" height="100%" fill="${r.wallColor}" data-layer="wall" style="cursor:pointer"/>
        ${hasTexture(r) ? `<rect width="100%" height="100%" fill="url(#${p}-wall-tex)" data-layer="wall" style="cursor:pointer"/>` : ""}`;
}

const flatZone = (r, { x, y, w, h }, look) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${CORNERS.zone}" stroke="${r.wallColor}" stroke-width="2.5" ${look}/>`;
const GROUNDS = {
  zone: flatZone,
  market: flatZone,
  platform: (r, { x, y, w, h }, look) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${r.glassBorderColor}" stroke-width="1.2" ${look}/>`
    + `<path d="M${x + 5} ${y + h - 5.5}h${+(w - 10).toFixed(1)}" stroke="${r.trimColor}" stroke-width="4"/>`,
  fence: (r, { x, y, w, h }, look) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${r.glassBorderColor}" stroke-width="1.4" ${look}/>${railing({ x, y, w }, r.glassBorderColor)}`,
  mosaic, garden, "stone-gate": stoneGate, scaffold, "palace-wall": palaceWall, rug, bridge: harbourBridge, arcade,
};
export const isGround = (r) => Object.hasOwn(GROUNDS, r.glassType);
export const edgeOf = (r) => (isGround(r) ? r.glassType : Object.hasOwn(GROUNDS, r.glassEdge ?? "") ? r.glassEdge : "");
export const TINT = "tint";
export const isGlass = (id) => id !== "none" && Object.hasOwn(MATERIALS.glassType, id) && !Object.hasOwn(GROUNDS, id);
const faceOfZone = (r) => (isPaint(r.zoneFace) ? r.zoneFace : "");
export const zoneFillOf = (r) => faceOfZone(r) || (isGround(r) ? TINT : r.glassType);

export function zoneWith(fill, edge) {
  const drawn = edge === "none" ? "" : edge;
  if (isPaint(fill)) return { zoneFace: fill, glassType: drawn || "none", glassEdge: undefined };
  if (fill === TINT) return { zoneFace: undefined, glassType: drawn || "zone", glassEdge: undefined };
  return { zoneFace: undefined, glassType: fill, glassEdge: drawn || undefined };
}
export const glassFactor = (id) => (id === TINT ? 0.85 : id === "clear" ? 0.38 : id === "bronze" || id === "smoked" ? 0.62 : 0.8);
const paintOf = (r, p) => (faceOfZone(r) === "wood" ? `url(#${p}-zone-grain)` : r[FACE_COLOURS[faceOfZone(r)]] ?? r.glassColor);
const roundOf = (r) => r.zoneRadius ?? (r.nodeRadius > 0 ? Math.min(r.nodeRadius, 4) : 0);
const hairlineOf = (r) => {
  const darkWall = isDarkHex(r.wallColor);
  const heavy = fillStyleOf(r) === "color-block";
  return `stroke="${heavy ? r.inkColor : darkWall ? "rgba(255,255,255,0.14)" : "rgba(26,28,32,0.14)"}" stroke-width="${heavy ? r.strokeWeight : 0.9}"`;
};

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {any[]} groups
 * @param {(group: any) => import("../types.d.ts").Recipe} [recipeOf]
 */
export function renderRoofs(r, groups, recipeOf = (_group) => r) {
  const holds = (a, b) => a !== b && b.x >= a.x && b.y >= a.y && b.x + b.w <= a.x + a.w && b.y + b.h <= a.y + a.h;
  const lookOf = (rg) => ({
    glass: blendHex(rg.glassColor, "#9fcfdc", 0.45),
    shine: isDarkHex(rg.wallColor) ? 0.2 : 0.6,
    bar: blendHex(rg.glassBorderColor, rg.glassColor, 0.6),
    rim: blendHex(rg.glassBorderColor, rg.glassColor, 0.45),
  });
  const outer = groups.filter((g) => !groups.some((other) => holds(other, g)));
  return outer.map((g) => [g, recipeOf(g)]).map(([g, rg]) => (edgeOf(rg) === "market" ? glassArches(g, lookOf(rg)) : "")).join("");
}

export function renderGlassPane(r, p, x, y, w, h) {
  const edge = edgeOf(r);
  const darkWall = isDarkHex(r.wallColor);
  const hit = `data-layer="glass" style="cursor:pointer"`;
  if (faceOfZone(r) || r.glassType === "none") {
    const fill = faceOfZone(r) ? paintOf(r, p) : darkWall ? "rgba(255,255,255,0.03)" : "rgba(26,28,32,0.025)";
    if (edge) return GROUNDS[edge](r, { x, y, w, h }, `fill="${fill}" ${hit}`);
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${roundOf(r)}" fill="${fill}" ${hairlineOf(r)} ${hit}/>`;
  }
  if (isGround(r)) return GROUNDS[r.glassType](r, { x, y, w, h }, `fill="${getGlassMaskColor(r)}" ${hit}`);
  const rx = edge ? CORNERS[edge] ?? 0 : roundOf(r);
  const inset = edge ? Math.max(1, rx) : 1;
  const borderRgb = hexToRgbStr(r.glassBorderColor);
  const stroke = `rgba(${borderRgb},0.42)`;
  const topHi = darkWall ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.85)";
  const hasSheen = r.glassType !== "fluted";
  const parts = [];
  if (hasSheen) {
    parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${p}-glass-fill)" ${hit}/>`);
    parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${p}-glass-sheen)" stroke="${stroke}" stroke-width="1" ${hit}/>`);
  } else {
    parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${p}-glass-fill)" stroke="${stroke}" stroke-width="1" ${hit}/>`);
  }
  parts.push(`<line x1="${x + inset}" y1="${y + 1}" x2="${x + w - inset}" y2="${y + 1}" stroke="${topHi}" stroke-width="1.1"/>`);
  parts.push(`<line x1="${x + 1}" y1="${y + inset}" x2="${x + 1}" y2="${y + h - inset}" stroke="${topHi}" stroke-width="0.7"/>`);

  if (edge) {
    parts.push(GROUNDS[edge](r, { x, y, w, h }, `fill="none"`));
  } else if (r.glassHardware === "rail") {
    parts.push(`<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="${r.glassBorderColor}" stroke-width="2"/>`);
    parts.push(`<line x1="${x}" y1="${y + h}" x2="${x + w}" y2="${y + h}" stroke="${r.glassBorderColor}" stroke-width="2"/>`);
  } else if (r.glassHardware === "pins") {
    const pyTop = h <= 20 ? y + h / 2 : y + 7;
    const pyBot = h <= 20 ? null : y + h - 7;
    const pts = pyBot ? [[x + 7, pyTop], [x + w - 7, pyTop], [x + 7, pyBot], [x + w - 7, pyBot]] : [[x + 7, pyTop], [x + w - 7, pyTop]];
    for (const [cx, cy] of pts) {
      parts.push(`<circle cx="${cx}" cy="${cy}" r="2.2" fill="#edf4f4" stroke="${r.glassBorderColor}" stroke-width="0.9"/>`);
    }
  }
  return parts.join("\n        ");
}

export function renderLightOverlay(r, p) {
  if (r.lightMode === "none") return "";
  if (r.lightMode === "skylight") {
    return `<polygon points="0,0 440,0 160,600 0,600" fill="url(#${p}-beam-1)" style="pointer-events:none"/>`;
  }
  if (r.lightMode === "dual-beam") {
    return (
      `<polygon points="0,0 380,0 120,600 0,600" fill="url(#${p}-beam-1)" style="pointer-events:none"/>\n` +
      `        <polygon points="440,0 600,0 340,600 180,600" fill="url(#${p}-beam-2)" style="pointer-events:none"/>`
    );
  }
  if (r.lightMode === "gallery-cone") {
    return `<polygon points="100,0 540,0 300,600 0,600" fill="url(#${p}-beam-1)" style="pointer-events:none"/>`;
  }
  return "";
}

export function getGlassMaskColor(r) {
  if (faceOfZone(r)) return r[FACE_COLOURS[faceOfZone(r)]] ?? r.glassColor;
  if (r.glassType === "none") return r.wallColor;
  return blendHex(r.wallColor, r.glassColor, clamp(r.glassOpacity * glassFactor(isGround(r) ? TINT : r.glassType), 0.1, 0.9));
}
