import assert from "node:assert/strict";
import { test } from "node:test";
import { choose, inTurn } from "../../core/choose.js";
import { isSkyline } from "../../core/draw/skyline.js";
import { optionsOf } from "../../core/style/labels.js";
import { OPTIONAL_FIELDS, RECIPE_FIELDS, sanitizeRecipe } from "../../core/style/recipe.js";
import { config, gallery, json, templates } from "../content.js";
import { mistakesAgainst } from "../schema.js";

const list = { type: "array", items: { type: "string" } };
const group = (properties) => ({ type: "object", properties, additionalProperties: false });
const CONFIG = group({ defaultStyle: { type: "string" }, home: group({ styles: list, templates: list }), gallery: group({ mix: list }), shareCard: group({ styles: list }), demo: group({ styles: list, wallTexture: { type: "string" }, wallColor: { type: "string" }, decoration: { type: "string" } }) });

const drawable = gallery.styles.map((id) => ({ id, ...json(`styles/${id}/style.json`) })).filter((style) => style.recipe);
const families = gallery.categories.map(({ id }) => id);
const groups = gallery.templateGroups.map(({ id }) => id);
const idsOf = (all) => all.map(({ id }) => id);
const stylesInTurn = (all, { gallery: { mix } = {} }) => inTurn(all, (style) => style.category, families, mix);
const chosen = (styles, texts, settings) => ({
  "defaultStyle": idsOf(choose(stylesInTurn(styles, settings), 1, [settings.defaultStyle])),
  "home.styles": idsOf(choose(stylesInTurn(styles, settings), 5, settings.home?.styles)),
  "home.templates": idsOf(choose(inTurn(texts, (template) => template.group, groups), 6, settings.home?.templates)),
  "shareCard.styles": idsOf(choose(stylesInTurn(styles, settings), 4, settings.shareCard?.styles)),
  "demo.styles": idsOf(choose(stylesInTurn(styles, settings), 17, settings.demo?.styles)),
});

test("config.json only holds settings that something reads", () => {
  assert.deepEqual(mistakesAgainst(config, CONFIG), []);
  assert.deepEqual(mistakesAgainst({}, CONFIG), []);
  assert.ok(mistakesAgainst({ home: { style: [] } }, CONFIG).length);
});

test("what config.json names comes first, in its order", () => {
  const now = chosen(drawable, templates, config);
  for (const [setting, wanted, all] of [
    ["defaultStyle", [config.defaultStyle].flat(), drawable], ["home.styles", config.home?.styles ?? [], drawable],
    ["home.templates", config.home?.templates ?? [], templates], ["shareCard.styles", config.shareCard?.styles ?? [], drawable],
    ["demo.styles", config.demo?.styles ?? [], drawable],
  ]) {
    const found = wanted.filter((id) => idsOf(all).includes(id));
    assert.deepEqual(now[setting].slice(0, found.length), found, setting);
  }
});

test("an id that is gone from config.json is mentioned and does no harm", (t) => {
  const { defaultStyle, home = {}, gallery: { mix = [] } = {}, shareCard = {}, demo = {} } = config;
  for (const [setting, wanted, known] of [
    ["defaultStyle", defaultStyle ? [defaultStyle] : [], idsOf(drawable)], ["home.styles", home.styles ?? [], idsOf(drawable)],
    ["home.templates", home.templates ?? [], idsOf(templates)], ["gallery.mix", mix, families], ["shareCard.styles", shareCard.styles ?? [], idsOf(drawable)],
    ["demo.styles", demo.styles ?? [], idsOf(drawable)],
  ]) {
    const gone = wanted.filter((id) => !known.includes(id));
    if (gone.length) t.diagnostic(`config.json, ${setting}: there is no "${gone.join('", "')}", so others are used`);
  }
});

test("whichever style or template is removed, others take its place", () => {
  const full = { "defaultStyle": 1, "home.styles": 5, "home.templates": 6, "shareCard.styles": 4, "demo.styles": 17 };
  const check = (styles, texts, settings, gone) => {
    for (const [setting, ids] of Object.entries(chosen(styles, texts, settings))) {
      assert.equal(new Set(ids).size, full[setting], `${setting} without ${gone}`);
      assert.ok(!ids.includes(gone), `${setting} still has ${gone}`);
    }
  };
  for (const settings of [config, {}]) {
    for (const { id } of drawable) check(drawable.filter((style) => style.id !== id), templates, settings, id);
    for (const { id } of templates) check(drawable, templates.filter((template) => template.id !== id), settings, id);
    for (const family of new Set(drawable.map((style) => style.category))) check(drawable.filter((style) => style.category !== family), templates, settings, family);
  }
});

test("each kind has its turn, and one that the mix leaves out comes after it", () => {
  const all = ["a1", "a2", "a3", "b1", "c1", "x1"].map((id) => ({ id, kind: id[0] }));
  const ids = (mix) => idsOf(inTurn(all, (item) => item.kind, ["a", "b", "c", "empty"], mix));
  assert.deepEqual(ids(), ["x1", "a1", "b1", "c1", "a2", "a3"]);
  assert.deepEqual(ids(["c", "a", "a", "gone"]), ["x1", "c1", "a1", "a2", "b1", "a3"]);
});

test("a list may be longer than the number that is needed, and names nothing twice", () => {
  const all = ["a", "b", "c", "d"].map((id) => ({ id }));
  assert.deepEqual(idsOf(choose(all, 2, ["d", "gone", "b", "d", "a"])), ["d", "b", "a"]);
  assert.deepEqual(idsOf(choose(all, 3, ["c"])), ["c", "a", "b"]);
  assert.deepEqual(idsOf(choose(all, 9)), ["a", "b", "c", "d"]);
});

test("base-recipe.json completes every recipe", () => {
  const base = json("base-recipe.json");
  assert.deepEqual(Object.keys(RECIPE_FIELDS).filter((key) => !OPTIONAL_FIELDS.includes(key) && !Object.hasOwn(base, key)), []);
  assert.deepEqual(sanitizeRecipe(base, {}), { recipe: base, invalid: [] });
});

test("the wall and decoration the animation picks are ones the maker offers", () => {
  const { wallTexture, wallColor, decoration } = config.demo ?? {};
  if (wallTexture) assert.ok(isSkyline(wallTexture), wallTexture);
  if (wallColor) assert.ok(json("maker/wall.json").wallColor.some(({ hex }) => hex === wallColor), wallColor);
  if (decoration) assert.ok(optionsOf("decoration").includes(decoration), decoration);
});
