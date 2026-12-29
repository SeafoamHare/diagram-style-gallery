import { MATERIALS } from "../style/generated.js";
import { RECIPE_FIELDS } from "../style/recipe.js";
import { FACE_COLOURS, contrastRatio, edgeStyleOf, hexToRgbStr, isPaint, legible, onSolid } from "./colour.js";
import { TINT, edgeOf, getGlassMaskColor, isGlass, isGround, zoneFillOf, zoneWith } from "./material.js";

const MOST = 300;
const isStyle = (id) => Object.hasOwn(MATERIALS.nodeStyle, id);
export const FILLS = Object.keys(MATERIALS.heroFace);
const OLD_FILLS = { flat: "light", solid: "accent" };
export const fillIn = (look) => OLD_FILLS[look.fill] ?? look.fill;
const isFill = (id) => FILLS.includes(id) || Object.hasOwn(OLD_FILLS, id);
const isZoneEdge = (id) => id === "none" || isGround({ glassType: id });
const oneOf = (...rules) => (v) => (typeof v === "string" && rules.some((rule) => rule(v)) ? v : undefined);
const PARTS = {
  fill: oneOf(isFill),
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
export function zoneRecipe(r, look) {
  const { edge, fillColour, edgeColour } = look;
  const fill = fillIn(look);
  const chosen = fill && isFill(fill) ? fill : zoneFillOf(r);
  const zone = zoneWith(fillColour && FACE_COLOURS[chosen] ? "light" : chosen, edge && isZoneEdge(edge) ? edge : edgeOf(r) || "none");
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
export function boxRecipe(r, look) {
  const { edge, fillColour, edgeColour } = look;
  const fill = fillIn(look);
  const hasEdge = Boolean(edge && isStyle(edge));
  const isOwn = Boolean(fill) && (!isPaint(fill) || fill === "wood");
  const { glassColor, glassOpacity } = isGlass(fill) ? MATERIALS.glassType[fill].look : {};
  const recipe = {
    ...r,
    nodeStyle: hasEdge ? edge : r.nodeStyle,
    ...(hasEdge && !r.nodeFill && edgeStyleOf(r.nodeStyle) !== r.nodeStyle && { nodeFill: r.nodeStyle }),
    ...(fill === "light" && { nodeFill: "flat", heroFace: undefined, boxFace: undefined }),
    ...(edgeColour && { trimColor: edgeColour }),
  };
  const own = isOwn ? { fill, colour: fillColour ?? glassColor, haze: glassOpacity } : {};
  return { recipe, paint: { face: isOwn ? undefined : fillColour ?? r[FACE_COLOURS[fill]], line: edgeColour, ...own } };
}

export const onFace = (r, face) => (contrastRatio(r.inkColor, face) >= 4.5
  ? { title: r.inkColor, sub: legible(r.mutedColor, face), tag: legible(r.mutedColor, face), line: `rgba(${hexToRgbStr(r.inkColor)},0.28)` }
  : onSolid(face));
