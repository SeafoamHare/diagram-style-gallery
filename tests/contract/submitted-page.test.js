import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import { recipeOf } from "../content.js";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const copy = mkdtempSync(join(tmpdir(), "dsg-site-"));
after(() => rmSync(copy, { recursive: true }));
mkdirSync(join(copy, "site"));
for (const path of ["core", "content", "LICENSES", "site/src", "site/astro.config.mjs", "site/package.json", "site/tsconfig.json"]) cpSync(join(ROOT, path), join(copy, path), { recursive: true });
for (const path of ["site/node_modules", "site/public"]) symlinkSync(join(ROOT, path), join(copy, path));

test("an accepted style gets a page with its maker's name", () => {
  const recipe = { ...recipeOf("matcha"), wallColor: "#fff7f0", eyebrowTag: "NIGHT MARKET" };
  writeFileSync(join(copy, "content/community/night-market.json"), JSON.stringify({ name: "夜市 <1981>", inspiration: "夜市招牌", author: "octocat", recipe }));
  const built = spawnSync("npm", ["run", "build"], { cwd: join(copy, "site"), encoding: "utf8" });
  assert.equal(built.status, 0, built.stderr);
  const page = readFileSync(join(copy, "site/dist/styles/night-market.html"), "utf8");
  assert.match(page, /夜市 &lt;1981&gt;/);
  assert.match(page, /https:\/\/github\.com\/octocat/);
  assert.match(page, /#composer\/mine\/night-market/);
  assert.match(page, /badge\.svg\)\]\(https:\S+styles\/night-market\.html\)/);
  assert.equal(page.match(/<svg /g).length, 2);
  assert.doesNotMatch(page, /undefined|NaN|hreflang/);
  assert.match(readFileSync(join(copy, "site/dist/sitemap.xml"), "utf8"), /styles\/night-market\.html/);
});
