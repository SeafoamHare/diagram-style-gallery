import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { GITHUB_HANDLE } from "../../core/link.js";
import { evaluateRecipeContrast } from "../../core/style/contrast.js";
import { OPTIONAL_FIELDS, RECIPE_FIELDS, sanitizeRecipe } from "../../core/style/recipe.js";
import { styleSchema } from "../../scripts/style-data.js";
import { mistakesAgainst } from "../schema.js";

const CONTENT = fileURLToPath(new URL("../../content", import.meta.url));
const read = (...path) => readFileSync(join(CONTENT, ...path), "utf8");
const json = (...path) => JSON.parse(read(...path));
const jsonIn = (folder) => readdirSync(join(CONTENT, folder)).filter((name) => name.endsWith(".json") && !name.startsWith("_")).map((name) => name.slice(0, -5));
const sorted = (list) => [...list].sort();

const gallery = json("gallery.json");
const styles = Object.fromEntries(readdirSync(join(CONTENT, "styles")).map((id) => [id, json("styles", id, "style.json")]));
const drawable = Object.keys(styles).filter((id) => styles[id].recipe);
const RECIPE_KEYS = Object.keys(RECIPE_FIELDS);
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const STYLE = styleSchema();

const isText = (value) => (Array.isArray(value) ? value.length > 0 && value.every((v) => typeof v === "string") : typeof value === "string" && value.trim() !== "");
const inBoth = (value, where) => { for (const lang of ["zh", "en"]) assert.ok(isText(value?.[lang]), `${where} has no "${lang}"`); };
function sameShape(a, b, where) {
  if (Array.isArray(a) !== Array.isArray(b) || typeof a !== typeof b) assert.fail(`${where} differs between the languages`);
  if (!a || typeof a !== "object" || Array.isArray(a)) return;
  assert.deepEqual(sorted(Object.keys(a)), sorted(Object.keys(b)), where);
  for (const key of Object.keys(a)) sameShape(a[key], b[key], `${where} › ${key}`);
}

test("gallery.json lists every style, template and guide once", () => {
  assert.deepEqual(sorted(gallery.styles), sorted(Object.keys(styles)));
  assert.deepEqual(sorted(gallery.templates), sorted(jsonIn("templates")));
  assert.deepEqual(sorted(gallery.guides), sorted(jsonIn("guides")));
  for (const id of [...gallery.styles, ...gallery.templates, ...gallery.guides]) assert.match(id, ID);
});

test("every kind of diagram has one name in each language", () => {
  assert.deepEqual(sorted(gallery.diagrams.map(({ id }) => id)), ["architecture", "everyday", "flowchart", "sequence"]);
  for (const diagram of gallery.diagrams) inBoth(diagram, `gallery.json › ${diagram.id}`);
  for (const lang of ["zh", "en"]) assert.equal(new Set(gallery.diagrams.map((diagram) => diagram[lang])).size, gallery.diagrams.length, lang);
});

for (const [id, style] of Object.entries(styles)) {
  test(`the style ${id} is complete`, () => {
    assert.deepEqual(mistakesAgainst(style, STYLE), []);
    assert.ok(gallery.categories.some((c) => c.id === style.category), `unknown category ${style.category}`);

    const specimens = readdirSync(join(CONTENT, "styles", id, "specimens"));
    assert.ok(specimens.length);
    for (const name of specimens) assert.match(name, /^(?:architecture|flowchart|sequence)\.html$/);
    if (!style.basedOn) return;
    const source = gallery.sources[style.basedOn];
    assert.ok(source, `${style.basedOn} is not in the sources`);
    assert.ok(existsSync(join(CONTENT, "..", source.license)), source.license);
    for (const name of specimens) assert.ok(read("styles", id, "specimens", name).includes(source.copyright), `${name} has lost the notice "${source.copyright}"`);
  });
}

test("a story has the same number of paragraphs in both languages and names its sources", () => {
  for (const id of Object.keys(styles).filter((id) => existsSync(join(CONTENT, "styles", id, "story.json")))) {
    const story = json("styles", id, "story.json");
    assert.deepEqual(sorted(Object.keys(story)), ["en", "sources", "zh"], id);
    for (const lang of ["zh", "en"]) assert.ok(Array.isArray(story[lang]) && isText(story[lang]) && story[lang].every(isText), `${id} › ${lang}`);
    assert.equal(story.zh.length, story.en.length, id);
    assert.ok(story.sources.length, `${id} names no source`);
    for (const { publisher, title, url } of story.sources) {
      assert.ok(isText(publisher) && isText(title), `${id} › ${url}`);
      assert.equal(new URL(url).protocol, "https:", `${id} › ${url}`);
    }
  }
});

const searched = ({ uses, words }) => [...uses.map((use) => [use.id, use.styles]), ...Object.entries(words)];

test("every style that another file names exists", () => {
  const named = [
    ...searched(json("search.json")).flatMap(([, ids]) => ids.filter((id) => !styles[id]).map((id) => [id, "search.json"])),
    ...["templates", "guides"].flatMap((folder) => jsonIn(folder).map((name) => [json(folder, `${name}.json`).style, `${folder}/${name}.json`])).filter(([id]) => !drawable.includes(id)),
  ];
  const gone = [...new Set(named.map(([id]) => id))].map((id) => `${id}: ${[...new Set(named.filter(([other]) => other === id).map(([, file]) => `content/${file}`))].join(", ")}`);
  assert.deepEqual(gone, [], `These styles do not exist or cannot be drawn in, and are still named in:\n  ${gone.join("\n  ")}`);
});

test("search words name a style once", () => {
  for (const [where, ids] of searched(json("search.json"))) assert.equal(new Set(ids).size, ids.length, `${where} names a style twice`);
});

test("templates and guides are complete in both languages", () => {
  const groups = gallery.templateGroups.map((g) => g.id);
  for (const id of gallery.templates) {
    const template = json("templates", `${id}.json`);
    assert.ok(groups.includes(template.group), `${id}: ${template.group}`);
    sameShape(template.zh, template.en, id);
  }
  for (const id of gallery.guides) {
    const guide = json("guides", `${id}.json`);
    sameShape(guide.zh, guide.en, id);
  }
  inBoth(json("example.json"), "example.json");
});

test("no translation is empty", () => {
  for (const name of jsonIn("i18n").filter((name) => name.endsWith(".en"))) for (const [zh, en] of Object.entries(json("i18n", `${name}.json`))) assert.ok(isText(en), `${name}: ${zh}`);
});

test("the texts of the pages say the same in both languages", () => {
  const { zh, en } = json("i18n", "pages.json");
  const textsIn = (part, where) => (typeof part === "string" ? [[where, part]] : Object.entries(part).flatMap(([key, value]) => textsIn(value, `${where} › ${key}`)));
  const slots = (text) => sorted(text.match(/\{\d\}/g) ?? []);
  const [chinese, english] = [zh, en].map((side) => textsIn(side, "pages.json"));
  assert.deepEqual(chinese.map(([where]) => where), english.map(([where]) => where));
  chinese.forEach(([where, text], i) => {
    assert.ok(isText(text) && isText(english[i][1]), where);
    if (where !== "pages.json › home › description") assert.deepEqual(slots(text), slots(english[i][1]), where);
    assert.doesNotMatch(text + english[i][1], /\d styles|\d 套/, `${where} counts the styles by hand`);
  });
});

function mistakesIn({ name, inspiration, author, recipe }) {
  const short = (value, longest) => isText(value) && value.length <= longest;
  const mistakes = [
    !short(name, 40) && '"name" must be 1–40 characters',
    !short(inspiration, 120) && '"inspiration" must be 1–120 characters',
    author && !GITHUB_HANDLE.test(author) && '"author" is not a GitHub handle',
  ].filter(Boolean);
  if (!recipe || typeof recipe !== "object") return [...mistakes, '"recipe" is missing'];
  const missing = RECIPE_KEYS.filter((key) => !["frame", ...OPTIONAL_FIELDS].includes(key) && !Object.hasOwn(recipe, key));
  const unknown = Object.keys(recipe).filter((key) => !RECIPE_KEYS.includes(key));
  const { recipe: clean, invalid } = sanitizeRecipe(recipe, { frame: "none" });
  if (missing.length) mistakes.push(`the recipe is missing ${missing.join(", ")}`);
  if (unknown.length) mistakes.push(`the recipe has unknown fields ${unknown.join(", ")}`);
  if (invalid.length) mistakes.push(`the recipe has invalid values in ${invalid.join(", ")}`);
  if (missing.length || invalid.length) return mistakes;
  const { ok, minRatio, worst } = evaluateRecipeContrast(clean);
  if (!ok) mistakes.push(`contrast ${minRatio.toFixed(1)}:1 is below 4.5:1 (${worst.fg} on ${worst.bg}); press "Some text is hard to read" on the site to fix it`);
  return mistakes;
}

test("submitted styles are complete and can be read", () => {
  for (const id of jsonIn("community")) {
    assert.match(id, ID);
    assert.ok(!styles[id], `"${id}" is already a built-in style`);
    assert.deepEqual(mistakesIn(json("community", `${id}.json`)), [], id);
  }
});

test("a submission with a mistake is refused with a reason", () => {
  const good = { name: "夜市 <1981>", inspiration: "夜市招牌", author: "octocat", recipe: { ...styles.matcha.recipe, wallColor: "#fff7f0" } };
  assert.deepEqual(mistakesIn(good), []);
  for (const [change, reason] of [
    [{ name: "" }, /"name"/],
    [{ inspiration: "x".repeat(121) }, /"inspiration"/],
    [{ author: "not a handle" }, /GitHub handle/],
    [{ recipe: undefined }, /"recipe" is missing/],
    [{ recipe: { ...good.recipe, inkColor: "#fff7f0" } }, /contrast 1/],
    [{ recipe: { ...good.recipe, wallColor: "red" } }, /invalid values in wallColor/],
    [{ recipe: { ...good.recipe, sparkle: 1 } }, /unknown fields sparkle/],
    [{ recipe: { wallColor: "#ffffff" } }, /missing wallTexture/],
  ]) assert.match(mistakesIn({ ...good, ...change }).join("\n"), reason);
});
