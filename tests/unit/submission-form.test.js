import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { submissionUrl } from "../../core/link.js";
import { recipeOf } from "../content.js";

const FORMS = new URL("../../.github/ISSUE_TEMPLATE/", import.meta.url);

test("the site fills in fields that the submission form has", () => {
  const { searchParams } = new URL(submissionUrl({ name: "夜市", inspiration: "夜市招牌", author: undefined, recipe: recipeOf("matcha") }));
  const form = new URL(searchParams.get("template"), FORMS);
  assert.ok(existsSync(form), form.pathname);
  const fields = [...readFileSync(form, "utf8").matchAll(/^ {4}id: (\w+)$/gm)].map(([, id]) => id);
  const filled = [...searchParams.keys()].filter((key) => !["template", "title"].includes(key));
  assert.ok(filled.includes("recipe"));
  for (const key of filled) assert.ok(fields.includes(key), key);
});
