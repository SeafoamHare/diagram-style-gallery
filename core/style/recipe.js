import { adjustForContrast, blendHex, clamp, fillStyleOf, hexToRgb, isDarkHex, rgbToHex } from "../draw/colour.js";
import { RECIPE } from "./generated.js";

const oneOf = (options) => (v) => (typeof v === "string" && options.includes(v) ? v : undefined);
const inRange = (lo, hi) => (v) => (typeof v === "number" && Number.isFinite(v) ? clamp(v, lo, hi) : undefined);
const upTo = (longest) => (v) => (typeof v === "string" ? v.slice(0, longest) : undefined);
const hexColor = (v) => {
  if (typeof v !== "string" || !/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) return undefined;
  return rgbToHex(...hexToRgb(v));
};

/** @param {import("../types.d.ts").RecipeField} field */
function readerOf({ enum: options, type, minimum, maximum, maxLength, pattern }) {
  if (options) return oneOf(options);
  if (type === "number") return inRange(minimum, maximum);
  return pattern ? hexColor : upTo(maxLength);
}

export const RECIPE_FIELDS = Object.fromEntries(Object.entries(RECIPE.properties).map(([key, field]) => [key, readerOf(field)]));
export const OPTIONAL_FIELDS = Object.keys(RECIPE_FIELDS).filter((key) => !RECIPE.required.includes(key));

/**
 * @param {import("../types.d.ts").Recipe} recipe
 * @returns {import("../types.d.ts").Recipe}
 */
export function withoutOptional(recipe) {
  const kept = Object.entries(recipe).filter(([key]) => !OPTIONAL_FIELDS.includes(key));
  return /** @type {import("../types.d.ts").Recipe} */ (Object.fromEntries(kept));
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
    linkColor: fillStyleOf(recipe) === "color-block" ? recipe.linkColor : seen,
    nodeHeroFill: blendHex(recipe.nodeSurface, seen, isDarkHex(recipe.nodeSurface) ? 0.2 : 0.11),
  };
}
