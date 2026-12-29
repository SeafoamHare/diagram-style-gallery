import { FACE_COLOURS, blendHex, clamp, contrastRatio, fillStyleOf, hexToRgbStr, isDarkHex, legible, onSolid } from "./colour.js";
import { FACES } from "./faces.js";
import { onFace } from "./looks.js";
import { TINT, glassFactor, isGlass } from "./material.js";

export const KIND_OF_ROLE = { core: "hero", service: "primary", input: "input", ext: "ext", opt: "opt", sandbox: "sandbox", store: "store" };
export const OUTLINE = { interchange: 2.8, "station-sign": 1.4, balcony: 1.2, "subway-sign": 1.2, peranakan: 1.4, stepped: 1.4, "neon-sign": 1.8, "palace-gate": 1.4, lattice: 1.4, surf: 1.4, "boba-cup": 1.4 };
export const PLAQUE_RIM = 3.6;

export const SOLID_FACES = {
  "solid-hero": { hero: "accentColor", input: "inkColor" },
  "color-block": { hero: "accentColor", input: "linkColor", sandbox: "trimColor" },
  interchange: { hero: "accentColor" },
  "station-sign": { hero: "accentColor", input: "inkColor", sandbox: "trimColor" },
  balcony: { hero: "accentColor" },
  "subway-sign": { hero: "accentColor" },
  peranakan: { hero: "accentColor" },
  stepped: { hero: "accentColor" },
  "palace-gate": { hero: "accentColor" },
  lattice: { hero: "accentColor" },
  surf: { hero: "accentColor" },
  "boba-cup": { hero: "trimColor" },
};

const FACE_OF = {
  primary: (r) => r.nodeSurface,
  hero: (r) => r.nodeHeroFill,
  sandbox: (r) => blendHex(r.nodeSurface, r.accentColor, isDarkHex(r.nodeSurface) ? 0.12 : 0.06),
  input: (r) => r.nodeSecondary,
  ext: (r) => blendHex(r.nodeSurface, r.nodeSecondary, 0.55),
  opt: (r) => r.nodeSecondary,
  store: (r) => blendHex(r.nodeSecondary, r.wallColor, 0.28),
};

const LINE_OF = {
  primary: (r) => ({ stroke: r.inkColor }),
  hero: (r, sw) => ({ stroke: r.accentColor, strokeWidth: Math.max(1.2, sw + 0.25) }),
  sandbox: (r, sw) => ({ stroke: `rgba(${hexToRgbStr(r.accentColor)},0.62)`, dash: ' stroke-dasharray="4,4"', strokeWidth: Math.max(1.1, sw) }),
  input: (r) => ({ stroke: r.mutedColor }),
  ext: (r) => ({ stroke: `rgba(${hexToRgbStr(r.inkColor)},0.42)` }),
  opt: (r) => ({ stroke: `rgba(${hexToRgbStr(r.inkColor)},0.36)`, dash: ' stroke-dasharray="4,3"' }),
  store: (r) => ({ stroke: r.mutedColor }),
};

export { FACE_COLOURS };
export const GLASS_HAZE = 0.5;
export const OWN_FACE = { hero: "heroFace", primary: "boxFace" };

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {string} kind
 * @returns {string}
 */
export function faceIdOf(r, kind) {
  const own = r[OWN_FACE[kind]];
  if (own) return own;
  const field = SOLID_FACES[fillStyleOf(r)]?.[kind];
  if (field) return Object.keys(FACE_COLOURS).find((id) => FACE_COLOURS[id] === field);
  return kind === "hero" && fillStyleOf(r) === "wood-core" ? "wood" : "light";
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {string} kind
 * @param {{ fill?: string, colour?: string, haze?: number }} [own]
 * @returns {{ fill: "solid" | "wood" | "light" | "tint" | "glass" | "none", colour: string }}
 */
export function faceOf(r, kind, own = {}) {
  const id = own.fill ?? faceIdOf(r, kind);
  if (FACE_COLOURS[id]) return { fill: "solid", colour: r[FACE_COLOURS[id]] };
  const colour = own.colour ?? colourOf(r, kind);
  if (id === "none") return { fill: "none", colour: r.wallColor };
  if (id === TINT || isGlass(id)) return { fill: id === TINT ? "tint" : "glass", colour: blendHex(r.wallColor, colour, clamp(hazeOf(r, own) * glassFactor(id), 0.1, 0.9)) };
  return { fill: id === "wood" ? "wood" : "light", colour };
}

export const solidFieldsOf = (r) => [...new Set(["hero", "input", "sandbox", "primary"].map((kind) => FACE_COLOURS[faceIdOf(r, kind)]).filter(Boolean))];

export const WOODEN = ["hero", "primary"];
export const woodsOf = (r) => WOODEN.filter((kind) => faceIdOf(r, kind) === "wood");
export const grainOf = (p, kind) => `url(#${p}-wood-grain${kind === "hero" ? "" : `-${kind}`})`;

const hazeOf = (r, own = {}) => own.haze ?? r.nodeGlassOpacity ?? GLASS_HAZE;
const colourOf = (r, kind) => (FACE_OF[kind] ?? FACE_OF.primary)(r);
export function paneOf(r, kind, own = {}) {
  const glassType = own.fill ?? faceIdOf(r, kind);
  if (!isGlass(glassType)) return null;
  const [glassColor, glassOpacity] = [own.colour ?? colourOf(r, kind), hazeOf(r, own)];
  return { glassType, glassColor, glassOpacity, name: `pane-${glassType}-${glassColor.slice(1)}-${Math.round(glassOpacity * 100)}` };
}
export const panesOf = (r) => WOODEN.map((kind) => paneOf(r, kind)).filter(Boolean);
export function grainOfOwn(r, kind, own = {}) {
  if (own.fill !== "wood") return null;
  const colour = own.colour ?? colourOf(r, kind);
  return { colour, name: `grain-${colour.slice(1)}` };
}
const glassOn = (p, kind, r, own) => {
  const pane = paneOf(r, kind, own);
  return pane && { fill: `url(#${p}-${pane.name}-glass-fill)`, sheen: pane.glassType === "fluted" ? "" : `url(#${p}-${pane.name}-glass-sheen)` };
};
const woodOn = (p, kind, r, own) => {
  const grain = grainOfOwn(r, kind, own);
  return grain ? `url(#${p}-${grain.name})` : grainOf(p, kind);
};
const ownOf = (paint) => (paint?.fill ? { fill: paint.fill, colour: paint.colour, haze: paint.haze } : {});

export const solidFace = (r, kind) => (faceOf(r, kind).fill === "solid" ? faceOf(r, kind).colour : null);

const dimFor = (r, face) => (contrastRatio(r.inkColor, face) < 4.5 ? onSolid(face) : null);
const PURE = { "#ffffff": "rgba(255,255,255,0.75)", "#000000": "rgba(0,0,0,0.6)" };
const clearFor = (r, face) => {
  const on = dimFor(r, face);
  if (!on || contrastRatio(on.title, face) >= 4.5) return on;
  const ink = contrastRatio("#ffffff", face) >= contrastRatio("#000000", face) ? "#ffffff" : "#000000";
  return { title: ink, sub: ink, tag: ink, line: PURE[ink] };
};
const SEE_THROUGH = ["tint", "glass", "none"];
export const nearFace = (face, colour) => contrastRatio(face, colour) < 1.5;
export const trimOn = (face, colour) => (nearFace(face, colour) ? onSolid(face).title : colour);

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {string} kind
 * @param {{ p?: string, paint?: import("../types.d.ts").Paint }} [options]
 */
export function boxLook(r, kind, { p = "", paint } = {}) {
  const sw = r.strokeWeight >= 1.6 ? 1.5 : 1.05;
  const isHero = kind === "hero";
  const fillStyle = fillStyleOf(r);
  const own = ownOf(paint);
  const { fill: filled, colour } = faceOf(r, kind, own);
  const solid = filled === "solid" ? colour : null;
  const isDashed = kind === "opt" || kind === "sandbox";
  const face = FACES[r.nodeStyle];

  const glass = filled === "glass" ? glassOn(p, kind, r, own) : null;
  let fill = filled === "wood" ? woodOn(p, kind, r, own) : glass ? glass.fill : colour;
  let { stroke, dash = "", strokeWidth = sw } = (LINE_OF[kind] ?? LINE_OF.primary)(r, sw);
  if (solid || fillStyle === "color-block") stroke = r.inkColor;
  if (fillStyle === "color-block") strokeWidth = Math.max(sw, r.strokeWeight);
  if (OUTLINE[r.nodeStyle]) strokeWidth = isDashed ? Math.min(2, OUTLINE[r.nodeStyle]) : OUTLINE[r.nodeStyle];
  if (r.nodeStyle === "interchange" && kind === "input") stroke = r.inkColor;
  if (r.nodeStyle === "balcony" && isHero) [stroke, strokeWidth] = [r.trimColor, PLAQUE_RIM];
  if (face?.edge && !isDashed) stroke = face.edge(r, isHero);
  const { face: painted, line } = paint || {};
  if (painted) fill = painted;
  if (line) stroke = line;
  const sheen = !painted && glass?.sheen || "";

  const onFill = painted ? onFace(r, painted) : solid ? onSolid(solid) : SEE_THROUGH.includes(filled) ? clearFor(r, colour) : dimFor(r, colour);
  const accented = kind === "hero" || kind === "sandbox";
  const [inkRgb, accRgb] = [r.inkColor, r.accentColor].map(hexToRgbStr);
  return {
    fill,
    sheen,
    face: painted || (OWN_FACE[kind] || own.fill ? colour : r.nodeSurface),
    stroke,
    strokeWidth,
    dash,
    onFill,
    title: onFill ? onFill.title : r.inkColor,
    sub: onFill ? onFill.sub : r.mutedColor,
    tag: onFill ? onFill.tag : accented ? legible(r.accentColor, /^#/.test(fill) ? fill : r.nodeHeroFill) : r.mutedColor,
    tagLine: onFill ? onFill.line : accented ? `rgba(${accRgb},0.50)` : `rgba(${inkRgb},0.28)`,
  };
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {boolean} isHero
 * @param {{ p?: string, paint?: import("../types.d.ts").Paint }} [options]
 */
export function diamondLook(r, isHero, { p = "", paint } = {}) {
  const own = ownOf(paint);
  const kind = isHero ? "hero" : r.boxFace || own.fill ? "primary" : null;
  const { fill: filled, colour } = kind ? faceOf(r, kind, own) : faceOf({ ...r, heroFace: undefined }, fillStyleOf(r) === "solid-hero" ? "hero" : "sandbox");
  const solid = filled === "solid" ? colour : null;
  const { face: painted, line } = paint || {};
  const glass = kind && filled === "glass" && !painted ? glassOn(p, kind, r, own) : null;
  const fill = painted || solid || (!kind ? r.nodeSurface : filled === "wood" ? woodOn(p, kind, r, own) : glass ? glass.fill : colour);
  const isPlaque = r.nodeStyle === "balcony" && isHero;
  const face = FACES[r.nodeStyle];
  const stroke = line || (isPlaque ? r.trimColor : face?.edge ? face.edge(r, isHero) : isHero && !solid ? r.accentColor : r.inkColor);
  const onFill = painted ? onFace(r, painted) : solid ? onSolid(solid) : SEE_THROUGH.includes(filled) ? clearFor(r, colour) : dimFor(r, kind ? colour : r.nodeSurface);
  const title = onFill ? onFill.title : r.inkColor;
  return {
    fill,
    sheen: glass?.sheen || "",
    stroke,
    strokeWidth: isPlaque ? PLAQUE_RIM : OUTLINE[r.nodeStyle] || (isHero ? Math.max(1.2, r.strokeWeight + 0.15) : Math.max(1, r.strokeWeight)),
    title,
    sub: solid && !painted ? title : onFill ? onFill.sub : r.mutedColor,
  };
}
