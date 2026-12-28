import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const COPIED = ["config.json", "core", "content", "LICENSES", "site/src", "site/astro.config.mjs", "site/package.json", "site/tsconfig.json"];
const LINKED = ["site/node_modules", "site/public"];

/**
 * @param {string} id
 * @param {object} submission
 */
export function buildWithSubmission(id, submission) {
  const copy = mkdtempSync(join(tmpdir(), "dsg-site-"));
  mkdirSync(join(copy, "site"));
  for (const path of COPIED) cpSync(join(ROOT, path), join(copy, path), { recursive: true });
  for (const path of LINKED) symlinkSync(join(ROOT, path), join(copy, path));
  writeFileSync(join(copy, "content/community", `${id}.json`), JSON.stringify(submission));
  const built = spawnSync("npm", ["run", "build"], { cwd: join(copy, "site"), encoding: "utf8" });
  if (built.status !== 0) throw new Error(built.stderr);
  return { at: (/** @type {string} */ path) => join(copy, "site/dist", path), remove: () => rmSync(copy, { recursive: true }) };
}
