import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const files = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], { cwd: ROOT, encoding: "utf8" })
  .split("\0").filter((file) => file && existsSync(ROOT + file));

const COMMENT = [
  [/\.(js|mjs|css)$/, /^\s*(\/\/|\/\*|\*\/)|\s\/\/(\s|$)|\s\/\*(?! \$\{)/],
  [/\.yml$|^\.git(attributes|ignore)$/, /^\s*#/],
  [/^index\.html$/, /<!--(?! \/?build:)/],
];
const NOT_OURS = /^(catalog\.js$|specimens\/)/;

test("the code has no comments", () => {
  const found = files.filter((file) => !NOT_OURS.test(file)).flatMap((file) => {
    const rule = COMMENT.find(([name]) => name.test(file));
    return rule ? readFileSync(ROOT + file, "utf8").split("\n").flatMap((line, i) => (rule[1].test(line) ? [`${file}:${i + 1}: ${line.trim()}`] : [])) : [];
  });
  assert.deepEqual(found, [], "say it in a name or in the commit message instead");
});

test("no new file is larger than 500 KB", () => {
  const large = files.filter((file) => statSync(ROOT + file).size > 500 * 1024);
  assert.deepEqual(large.sort(), ["thumbs/en/templates/login-picture.png", "thumbs/templates/login-picture.png"]);
});
