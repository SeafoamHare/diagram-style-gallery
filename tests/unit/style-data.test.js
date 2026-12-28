import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { TARGET, styleData } from "../../scripts/style-data.js";
import { json, recipeOf } from "../content.js";
import { mistakesAgainst } from "../schema.js";

const schema = json("style.schema.json");
const materials = json("materials.json");
const { recipe } = schema.definitions;
const sorted = (list) => [...list].sort();
const optionsIn = (fields) => Object.fromEntries(Object.entries(fields).filter(([, field]) => field.enum).map(([key, field]) => [key, field.enum]));

test("core/ draws with the data in content/", () => {
  assert.ok(readFileSync(TARGET, "utf8").replace(/\r\n/g, "\n") === styleData(), 'Run "npm run generate" after a change to style.schema.json or materials.json.');
});

test("every option of a recipe has a name, and every name is an option", () => {
  const { decoration, ...named } = Object.fromEntries(Object.entries(materials).map(([group, options]) => [group, Object.keys(options)]));
  assert.ok(decoration.length);
  assert.deepEqual(named, optionsIn(recipe.properties));
});

test("a name is in both languages, and walls, glass and boxes have an eyebrow", () => {
  for (const [group, options] of Object.entries(materials)) {
    const fields = ["wallTexture", "glassType", "nodeStyle"].includes(group) ? ["zh", "en", "eyebrow"] : ["zh", "en"];
    for (const [id, names] of Object.entries(options)) {
      assert.deepEqual(Object.keys(names), fields, `${group} › ${id}`);
      for (const lang of ["zh", "en"]) assert.match(names[lang], /\S/, `${group} › ${id} › ${lang}`);
    }
  }
});

test("the only pattern in a recipe is that of a colour", () => {
  for (const [key, field] of Object.entries(recipe.properties)) {
    assert.equal(field.pattern, undefined, key);
    if (field.$ref) assert.equal(field.$ref, "#/definitions/colour", key);
  }
});

test("the types have the fields of the schema", () => {
  for (const [file, name, { properties }] of [["core/types.d.ts", "Recipe", recipe], ["site/src/styles.ts", "StyleFile", schema]]) {
    const [, body] = readFileSync(new URL(`../../${file}`, import.meta.url), "utf8").match(new RegExp(`interface ${name} \\{([^}]*)\\}`));
    assert.deepEqual(sorted([...body.matchAll(/(\w+)\??:/g)].map(([, field]) => field)), sorted(Object.keys(properties)), `${file} › ${name}`);
  }
});

test("a style with a mistake is refused with a reason", () => {
  const good = json("styles/matcha/style.json");
  const { cssVars, recipe: _recipe, ...neither } = good;
  const { frame: _frame, ...unframed } = recipeOf("matcha");
  const withRecipe = (change) => ({ ...good, recipe: { ...good.recipe, ...change } });
  assert.deepEqual(mistakesAgainst(good, schema), []);
  assert.deepEqual(mistakesAgainst({ ...neither, cssVars }, schema), []);
  for (const [style, reason] of [
    [neither, /^it has no "recipe", or it has no "cssVars"$/],
    [{ ...good, sparkle: 1 }, /^sparkle is an unknown field$/],
    [{ ...good, mode: "dim" }, /^mode is "dim", not one of light, dark$/],
    [{ ...good, featured: "no" }, /^featured is not of type boolean$/],
    [{ ...good, name: { zh: "抹茶" } }, /^name has no "en"$/],
    [{ ...good, spec: { zh: "抹茶", en: " " } }, /^spec › en is " ", which does not match/],
    [{ ...good, swatches: [good.swatches[0], { ...good.swatches[1], hex: "white" }] }, /^swatches › 2 › hex is "white"/],
    [{ ...good, recipe: unframed }, /^recipe has no "frame"$/],
    [withRecipe({ nodeStyle: "wood" }), /^recipe › nodeStyle is "wood", not one of flat, /],
    [withRecipe({ nodeRadius: 99 }), /^recipe › nodeRadius is 99, above 24$/],
    [withRecipe({ wallIntensity: 0 }), /^recipe › wallIntensity is 0, below 0.02$/],
    [withRecipe({ accentColor: "#263" }), /^recipe › accentColor is "#263"/],
    [withRecipe({ eyebrowTag: "x".repeat(81) }), /^recipe › eyebrowTag is longer than 80 characters$/],
  ]) {
    const mistakes = mistakesAgainst(style, schema);
    assert.equal(mistakes.length, 1, mistakes.join("\n"));
    assert.match(mistakes[0], reason);
  }
});

test("a rule that the tests cannot check is not passed over", () => {
  assert.throws(() => mistakesAgainst(1, { multipleOf: 2 }), /cannot check "multipleOf"/);
});
