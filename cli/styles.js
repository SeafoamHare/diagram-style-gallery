import { readFileSync } from "node:fs";
import { choose, inTurn } from "../core/choose.js";
import { isDarkHex } from "../core/draw/colour.js";
import { decodeRecipe } from "../core/link.js";
import { sanitizeRecipe, withMainColor } from "../core/style/recipe.js";
import { config, readJson, submitted } from "./content.js";
import { LANG, say, wrong } from "./language.js";

const { categories, styles } = readJson("gallery.json");
const drawable = styles.map((id) => ({ id, ...readJson(`styles/${id}/style.json`) })).filter((style) => style.recipe);
const inMix = inTurn(drawable, (style) => style.category, categories.map(({ id }) => id), config.gallery?.mix);
export const DEFAULT_STYLE = choose(inMix, 1, [config.defaultStyle])[0].id;

const builtIn = drawable.map(({ id, mode, name, recipe }) => ({ id, mode, name: name[LANG], label: name[LANG], recipe }));
const community = submitted().map(({ id, name, author, recipe }) => ({
  id, mode: isDarkHex(recipe.wallColor) ? "dark" : "light", name, label: author ? `${name} (@${author})` : name, recipe: sanitizeRecipe(recipe, { frame: "none" }).recipe,
}));
const all = [...builtIn, ...community];

export const listStyles = () => all.map(({ id, mode, label }) => ({ id, mode, name: label }));

function fromFile(path, base) {
  let raw;
  try { raw = JSON.parse(readFileSync(path, "utf8")); } catch (err) { wrong(`讀不了 ${path}：${err.message}`, `Cannot read ${path}: ${err.message}`); }
  const given = (raw && raw.recipe) || raw;
  if (!given || !given.wallColor || !given.inkColor) wrong(`${path} 不是風格配方`, `${path} is not a style recipe`);
  const { recipe, invalid } = sanitizeRecipe(given, base);
  if (invalid.length) wrong(`${path} 有無效的欄位：${invalid.join("、")}`, `${path} has invalid fields: ${invalid.join(", ")}`);
  return { name: String(raw.name || ""), recipe };
}

export function readStyle(value) {
  const base = readJson("base-recipe.json");
  const link = value.match(/#r\/([\w-]+)/);
  if (link) {
    const shared = decodeRecipe(link[1], base);
    if (!shared) wrong("這個分享連結讀不出來，可能沒有複製完整", "This share link cannot be read; it may be incomplete");
    return { name: shared.name, recipe: shared.recipe };
  }
  if (/\.json$/i.test(value)) return fromFile(value, base);
  const known = all.find((style) => style.id === value);
  if (known) return { id: known.id, name: known.name, recipe: known.recipe };
  const near = all.map((style) => style.id).filter((id) => value && (id.includes(value) || value.includes(id)));
  return wrong(
    `沒有「${value}」這套風格。${near.length ? `是不是 ${near.join("、")}？` : ""}用 --list 看全部`,
    `There is no style "${value}". ${near.length ? `Did you mean ${near.join(", ")}? ` : ""}Use --list to see them all`,
  );
}

export function recolour({ name, recipe }, color) {
  const hex = `#${color.replace("#", "").toLowerCase()}`;
  const recoloured = withMainColor(recipe, hex);
  const used = recoloured.accentColor.toLowerCase();
  if (used !== hex) console.error(say(`注意：${hex} 在 ${name || "這套風格"} 的底色上看不清楚，改用 ${used}`, `Note: ${hex} is hard to see on the background of ${name || "this style"}, so ${used} is used`));
  return { name, recipe: recoloured };
}
