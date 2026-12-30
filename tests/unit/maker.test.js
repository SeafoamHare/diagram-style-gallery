import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";
import { edgeStyleOf } from "../../core/draw/colour.js";
import { FILLS } from "../../core/draw/looks.js";
import { optionsOf } from "../../core/style/labels.js";
import { styleSchema } from "../../scripts/style-data.js";
import { CONTENT, json } from "../content.js";
import { mistakesAgainst } from "../schema.js";

const rules = Object.fromEntries(styleSchema().properties.recipe.allOf.flatMap(({ properties }) => Object.entries(properties)));
const mistakesIn = (value, field, ...path) => (rules[field] ? mistakesAgainst(value, rules[field], [...path, field]) : [`${[...path, field].join(" › ")} is not in recipe/`]);
const allMistakesIn = (values, ...path) => Object.entries(values).flatMap(([field, value]) => mistakesIn(value, field, ...path));
const ACROSS = ["shuffle.json", "tone.json"];
const parts = readdirSync(new URL("maker/", CONTENT)).filter((name) => !ACROSS.includes(name)).map((name) => name.replace(/\.json$/, ""));

test("a suggestion is in the file of its part, has a name in both languages and may be used in a recipe", () => {
  assert.ok(parts.length);
  for (const part of parts) {
    const { pairs = [], mainColor = [], menuGroups: _, ...fields } = json(`maker/${part}.json`);
    assert.ok(part === "colour" || !pairs.length && !mainColor.length, part);
    const own = Object.keys(json(`recipe/${part}/schema.json`).properties);
    for (const [field, choices] of Object.entries({ ...fields, ...(mainColor.length && { accentColor: [...fields.accentColor, ...mainColor] }) })) {
      assert.ok(own.includes(field), `maker/${part}.json has ${field}, which is not in recipe/${part}/`);
      for (const { zh, en, ...choice } of choices) {
        for (const name of [zh, en]) assert.match(name ?? "", /\S/, `${part} › ${field}`);
        const [[kind, value], ...more] = Object.entries(choice);
        assert.deepEqual([kind, more], [rules[field].pattern ? "hex" : "value", []], `${part} › ${field} › ${zh}`);
        assert.deepEqual(mistakesIn(value, field, part, zh), []);
      }
    }
    for (const { zh, en, ...colours } of pairs) {
      for (const name of [zh, en]) assert.match(name ?? "", /\S/, `${part} › pairs`);
      assert.deepEqual(Object.keys(colours), ["accentColor", "linkColor", "nodeHeroFill"], zh);
      assert.deepEqual(allMistakesIn(colours, part, zh), []);
    }
  }
});

test("the colours for a light and a dark wall may be used in a recipe", () => {
  for (const [tone, layers] of Object.entries(json("maker/tone.json"))) for (const [layer, values] of Object.entries(layers)) assert.deepEqual(allMistakesIn(values, tone, layer), []);
});

test("whatever a shuffle draws may be used in a recipe", () => {
  const { headerBarWith, ...groups } = json("maker/shuffle.json");
  for (const [group, fields] of Object.entries(groups)) for (const [field, choices] of Object.entries(fields)) {
    const values = Array.isArray(choices) ? choices : [choices.minimum, choices.maximum];
    assert.ok(values.length, `${group} › ${field}`);
    for (const value of values) assert.deepEqual(mistakesIn(value, field, group), []);
  }
  for (const [field, bars] of Object.entries(headerBarWith)) for (const [id, bar] of Object.entries(bars)) {
    assert.deepEqual([...mistakesIn(id, field, "headerBarWith"), ...mistakesIn(bar, "headerBar", "headerBarWith", id)], []);
  }
});

test("every edge and fill of a node is in one group of its panel, and each group has a name in both languages", () => {
  const { menuGroups } = json("maker/node.json");
  const offered = { nodeStyle: optionsOf("nodeStyle").filter((id) => edgeStyleOf(id) === id), heroFace: FILLS };
  assert.deepEqual(Object.keys(menuGroups).sort(), Object.keys(offered).sort());
  for (const [field, groups] of Object.entries(menuGroups)) {
    for (const { zh, en, ids } of groups) {
      for (const name of [zh, en]) assert.match(name ?? "", /\S/, `${field} › groups`);
      assert.ok(ids.length, `${field} › ${zh}`);
    }
    assert.deepEqual(groups.flatMap(({ ids }) => ids).sort(), [...offered[field]].sort(), field);
  }
});
