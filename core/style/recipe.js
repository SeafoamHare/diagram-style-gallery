import { adjustForContrast, blendHex, clamp, hexToRgb, isDarkHex, rgbToHex } from "../draw/colour.js";
import { LABELS } from "./labels.js";

const oneOf = (options) => (v) => (typeof v === "string" && options.includes(v) ? v : undefined);
const inRange = (lo, hi) => (v) => (typeof v === "number" && Number.isFinite(v) ? clamp(v, lo, hi) : undefined);
const hexColor = (v) => {
  if (typeof v !== "string" || !/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) return undefined;
  return rgbToHex(...hexToRgb(v));
};

export const RECIPE_FIELDS = {
  wallTexture: oneOf(Object.keys(LABELS.wallTexture)),
  lightMode: oneOf(Object.keys(LABELS.lightMode)),
  shadowMode: oneOf(Object.keys(LABELS.shadowMode)),
  glassType: oneOf(Object.keys(LABELS.glassType)),
  glassHardware: oneOf(Object.keys(LABELS.glassHardware)),
  nodeStyle: oneOf(Object.keys(LABELS.nodeStyle)),
  titleFont: oneOf(Object.keys(LABELS.titleFont)),
  headerBar: oneOf(Object.keys(LABELS.headerBar)),
  frame: oneOf(Object.keys(LABELS.frame)),
  lineStyle: oneOf(Object.keys(LABELS.lineStyle)),
  startMark: oneOf(Object.keys(LABELS.startMark)),
  focusMark: oneOf(Object.keys(LABELS.focusMark)),
  endMark: oneOf(Object.keys(LABELS.endMark)),
  wallIntensity: inRange(0.02, 0.35),
  lightOpacity: inRange(0.04, 0.55),
  shadowStrength: inRange(0.04, 0.45),
  glassOpacity: inRange(0.08, 0.92),
  nodeRadius: inRange(0, 24),
  strokeWeight: inRange(0.5, 4),
  eyebrowTag: (v) => (typeof v === "string" ? v.slice(0, 80) : undefined),
};
for (const key of [
  "wallColor", "lightColor", "glassColor", "glassBorderColor", "nodeSurface", "nodeSecondary",
  "nodeHeroFill", "trimColor", "inkColor", "mutedColor", "accentColor", "linkColor",
]) RECIPE_FIELDS[key] = hexColor;

export const OPTIONAL_FIELDS = ["lineStyle", "focusMark", "startMark", "endMark"];

/**
 * @param {import("../types.d.ts").Recipe} recipe
 * @returns {import("../types.d.ts").Recipe}
 */
export function withoutOptional({ lineStyle: _line, focusMark: _key, startMark: _start, endMark: _end, ...rest }) {
  return rest;
}

/**
 * @param {Record<string, unknown>} raw
 * @param {Partial<import("../types.d.ts").Recipe>} base
 * @returns {{ recipe: import("../types.d.ts").Recipe, invalid: string[] }}
 */
export function sanitizeRecipe(raw, base) {
  const recipe = /** @type {import("../types.d.ts").Recipe} */ ({ ...base });
  const invalid = [];
  for (const [key, parse] of Object.entries(RECIPE_FIELDS)) {
    if (!Object.hasOwn(raw, key)) continue;
    const value = parse(raw[key]);
    if (value === undefined) invalid.push(key);
    else recipe[key] = value;
  }
  return { recipe, invalid };
}

/**
 * @param {import("../types.d.ts").Recipe} recipe
 * @param {string} hex
 * @returns {import("../types.d.ts").Recipe}
 */
export function withMainColor(recipe, hex) {
  const seen = adjustForContrast(hex, recipe.wallColor, isDarkHex(recipe.wallColor) ? 3.5 : 2.4);
  return {
    ...recipe,
    accentColor: seen,
    linkColor: recipe.nodeStyle === "color-block" ? recipe.linkColor : seen,
    nodeHeroFill: blendHex(recipe.nodeSurface, seen, isDarkHex(recipe.nodeSurface) ? 0.2 : 0.11),
  };
}
