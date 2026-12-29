import { MATERIALS } from "../style/generated.js";
import { RECIPE_FIELDS } from "../style/recipe.js";
import { contrastRatio, edgeStyleOf, hexToRgbStr, legible, onSolid } from "./colour.js";
import { TINT, edgeOf, getGlassMaskColor, isGround, zoneFillOf, zoneWith } from "./material.js";

const MOST = 300;
const isStyle = (id) => Object.hasOwn(MATERIALS.nodeStyle, id);
export const BOX_FILLS = ["flat", "solid"];
const isZoneFill = (id) => id === TINT || (Object.hasOwn(MATERIALS.glassType, id) && !isGround({ glassType: id }));
const isZoneEdge = (id) => id === "none" || isGround({ glassType: id });
const oneOf = (...rules) => (v) => (typeof v === "string" && rules.some((rule) => rule(v)) ? v : undefined);
const PARTS = {
  fill: oneOf(isZoneFill, (id) => BOX_FILLS.includes(id)),
  edge: oneOf(isZoneEdge, isStyle),
  fillColour: RECIPE_FIELDS.glassColor,
  edgeColour: RECIPE_FIELDS.glassBorderColor,
};

/**
 * @param {unknown} raw
 * @returns {import("../types.d.ts").Looks | undefined}
 */
export function readLooks(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const kept = Object.entries(raw).slice(0, MOST).flatMap(([id, look]) => {
    if (id.length > 1000 || !look || typeof look !== "object") return [];
    const parts = Object.entries(PARTS).map(([part, read]) => [part, read(look[part])]).filter(([, value]) => value !== undefined);
    return parts.length ? [[id, Object.fromEntries(parts)]] : [];
  });
  return Object.fromEntries(kept);
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {import("../types.d.ts").ItemLook} look
 * @returns {import("../types.d.ts").Recipe}
 */
export function zoneRecipe(r, { fill, edge, fillColour, edgeColour }) {
  const zone = zoneWith(fill && isZoneFill(fill) ? fill : zoneFillOf(r), edge && isZoneEdge(edge) ? edge : edgeOf(r) || "none");
  const lookOf = (id) => MATERIALS.glassType[id]?.look ?? {};
  const { glassColor, glassOpacity } = fill ? lookOf(fill === TINT ? zone.glassType : fill) : {};
  const { glassBorderColor } = edge ? lookOf(edge === "none" ? zone.glassType : edge) : {};
  const recipe = {
    ...r,
    ...zone,
    ...(glassColor && glassOpacity && { glassOpacity }),
    glassColor: fillColour ?? (glassOpacity && glassColor) ?? r.glassColor,
    glassBorderColor: edgeColour ?? glassBorderColor ?? r.glassBorderColor,
  };
  return { ...recipe, mutedColor: legible(r.mutedColor, getGlassMaskColor(recipe)) };
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {import("../types.d.ts").ItemLook} look
 */
export function boxRecipe(r, { fill, edge, fillColour, edgeColour }) {
  const hasEdge = Boolean(edge && isStyle(edge));
  const recipe = {
    ...r,
    nodeStyle: hasEdge ? edge : r.nodeStyle,
    ...(hasEdge && !r.nodeFill && edgeStyleOf(r.nodeStyle) !== r.nodeStyle && { nodeFill: r.nodeStyle }),
    ...(fill === "flat" && { nodeFill: "flat", heroFace: undefined, boxFace: undefined }),
    ...(edgeColour && { trimColor: edgeColour }),
  };
  return { recipe, paint: { face: fillColour ?? (fill === "solid" ? r.accentColor : undefined), line: edgeColour } };
}

export const onFace = (r, face) => (contrastRatio(r.inkColor, face) >= 4.5
  ? { title: r.inkColor, sub: legible(r.mutedColor, face), tag: legible(r.mutedColor, face), line: `rgba(${hexToRgbStr(r.inkColor)},0.28)` }
  : onSolid(face));
