import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, test } from "node:test";
import { buildWithSubmission } from "../built-copy.js";
import { recipeOf } from "../content.js";

test("an accepted style gets a page with its maker's name", () => {
  const recipe = { ...recipeOf("matcha"), wallColor: "#fff7f0", eyebrowTag: "NIGHT MARKET" };
  const { at, remove } = buildWithSubmission("night-market", { name: "夜市 <1981>", inspiration: "夜市招牌", author: "octocat", recipe });
  after(remove);
  const page = readFileSync(at("styles/night-market.html"), "utf8");
  assert.match(page, /夜市 &lt;1981&gt;/);
  assert.match(page, /https:\/\/github\.com\/octocat/);
  assert.match(page, /#composer\/mine\/night-market/);
  assert.match(page, /badge\.svg\)\]\(https:\S+styles\/night-market\.html\)/);
  assert.equal(page.match(/<svg /g).length, 2);
  assert.doesNotMatch(page, /undefined|NaN|hreflang/);
  assert.match(readFileSync(at("sitemap.xml"), "utf8"), /styles\/night-market\.html/);
});
