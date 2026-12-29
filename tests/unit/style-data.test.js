import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { shortLabel } from "../../core/style/labels.js";
import { TARGET, decorations, styleData, styleSchema } from "../../scripts/style-data.js";
import { CONTENT, json, read, recipeOf } from "../content.js";
import { mistakesAgainst } from "../schema.js";

const schema = styleSchema();
const index = json("recipe/schema.json");
const folders = index.allOf.map(({ $ref }) => $ref.replace(/\/schema\.json$/, ""));
const elements = folders.map((folder) => [folder, json(`recipe/${folder}/schema.json`)]);
const fields = schema.properties.recipe.allOf.flatMap(({ properties }) => Object.entries(properties));
const sorted = (list) => [...list].sort();

test("core/ draws with the data in content/", () => {
  assert.ok(readFileSync(TARGET, "utf8").replace(/\r\n/g, "\n") === styleData(), 'Run "npm run generate" after a change to content/recipe/ or content/decorations.json.');
});

test("recipe/schema.json lists every folder, and a folder holds its fields and nothing else", () => {
  const inside = readdirSync(new URL("recipe/", CONTENT), { withFileTypes: true });
  assert.deepEqual(sorted(folders), sorted(inside.filter((entry) => entry.isDirectory()).map((entry) => entry.name)));
  for (const [folder, { properties }] of elements) {
    const chosen = Object.keys(properties).filter((field) => properties[field].$ref === `${field}.json`);
    assert.deepEqual(sorted(readdirSync(new URL(`recipe/${folder}/`, CONTENT)).filter((name) => name.endsWith(".json"))), sorted(["schema.json", ...chosen.map((field) => `${field}.json`)]), folder);
  }
});

test("a schema refers only to what is below it, so that parts do not depend on each other", () => {
  const colour = "colour.schema.json";
  const mayUse = {
    "style.schema.json": ["recipe/schema.json", colour],
    "recipe/schema.json": folders.map((folder) => `recipe/${folder}/schema.json`),
    ...Object.fromEntries(elements.map(([folder, { properties }]) => [`recipe/${folder}/schema.json`, [colour, ...Object.keys(properties).map((field) => `recipe/${folder}/${field}.json`)]])),
  };
  const files = readdirSync(CONTENT, { recursive: true }).map((path) => path.replaceAll("\\", "/")).filter((path) => /^recipe\/.*\.json$|schema\.json$|^decorations\.json$/.test(path));
  assert.ok(Object.keys(mayUse).every((file) => files.includes(file)));
  for (const file of files) {
    const used = [...read(file).matchAll(/"\$ref": *"([^"#]+)/g)].map(([, ref]) => new URL(ref, new URL(file, CONTENT)).href.replace(CONTENT.href, ""));
    const wrong = used.filter((other) => !mayUse[file]?.includes(other));
    assert.deepEqual(wrong, [], `${file} may not refer to ${wrong.join(", ")}`);
  }
});

test("a field is in one folder only, and what a folder requires is one of its fields", () => {
  const names = fields.map(([field]) => field);
  assert.equal(new Set(names).size, names.length);
  for (const [folder, { required, properties }] of elements) assert.deepEqual(required.filter((field) => !properties[field]), [], folder);
});

test("an option has an id of its own and names in both languages, and walls, glass and boxes have an eyebrow", () => {
  for (const [field, { anyOf }] of [...fields.filter(([, rule]) => rule.anyOf), ["decoration", decorations()]]) {
    const parts = ["wallTexture", "glassType", "glassEdge", "nodeStyle", "nodeFill"].includes(field) ? ["const", "zh", "en", "eyebrow"] : ["const", "zh", "en"];
    assert.equal(new Set(anyOf.map((option) => option.const)).size, anyOf.length, field);
    for (const { menu: _menu, look: _look, edgeAs: _edgeAs, ...option } of anyOf) {
      assert.deepEqual(Object.keys(option), parts, `${field} › ${option.const}`);
      for (const lang of ["zh", "en"]) assert.match(option[lang], /\S/, `${field} › ${option.const} › ${lang}`);
    }
  }
});

test("a name for the menu is in both languages, and only there when it differs", () => {
  for (const [field, { anyOf }] of fields.filter(([, rule]) => rule.anyOf)) for (const { const: id, menu } of anyOf.filter((option) => option.menu)) {
    assert.deepEqual(Object.keys(menu), ["zh", "en"], `${field} › ${id}`);
    for (const name of Object.values(menu)) assert.match(name, /\S/, `${field} › ${id}`);
    assert.notDeepEqual(menu, { zh: shortLabel(field, id, "zh"), en: shortLabel(field, id, "en") }, `${field} › ${id} has this name already`);
  }
});

test("a box style drawn with the edge of another names a style that has an edge of its own", () => {
  for (const [field, { anyOf }] of fields.filter(([, rule]) => rule.anyOf)) for (const { const: id, edgeAs } of anyOf.filter((option) => "edgeAs" in option)) {
    assert.ok(["nodeStyle", "nodeFill"].includes(field), `${field} › ${id}`);
    const other = anyOf.find((option) => option.const === edgeAs);
    assert.ok(other && other.const !== id && !("edgeAs" in other), `${id} › ${edgeAs}`);
  }
});

test("every glass has a look to start with, made of the other fields of glass", () => {
  const { glassType, glassEdge, ...others } = Object.fromEntries(elements).glass.properties;
  for (const [field, { anyOf }] of fields.filter(([, rule]) => rule.anyOf)) for (const { const: id, look } of anyOf) {
    if (!["glassType", "glassEdge"].includes(field) || id === "none") assert.equal(look, undefined, `${field} › ${id}`);
    else assert.deepEqual(sorted(Object.keys(look ?? {})), sorted(Object.keys(others)), id);
  }
  const rules = Object.fromEntries(fields);
  for (const { const: id, look = {} } of rules.glassType.anyOf) assert.deepEqual(Object.entries(look).flatMap(([field, value]) => mistakesAgainst(value, rules[field], [id, field])), []);
});

test("the only pattern in a recipe is that of a colour", () => {
  const { pattern } = json("colour.schema.json");
  for (const [field, rule] of fields) if (rule.pattern) assert.equal(rule.pattern, pattern, field);
});

test("the types have the fields of the schema", () => {
  for (const [file, name, properties] of [["core/types.d.ts", "Recipe", Object.fromEntries(fields)], ["site/src/styles.ts", "StyleFile", schema.properties]]) {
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
    [{ ...good, tags: "綠色" }, /^tags is not of type array$/],
    [{ ...good, name: { zh: "抹茶" } }, /^name has no "en"$/],
    [{ ...good, spec: { zh: "抹茶", en: " " } }, /^spec › en is " ", which does not match/],
    [{ ...good, swatches: [good.swatches[0], { ...good.swatches[1], hex: "white" }] }, /^swatches › 2 › hex is "white"/],
    [{ ...good, recipe: unframed }, /^recipe has no "frame"$/],
    [withRecipe({ nodeStyle: "wood" }), /^recipe › nodeStyle is "wood", not one of .*\bshelf\b/],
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
