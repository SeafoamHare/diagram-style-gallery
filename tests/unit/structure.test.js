import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const SKIPPED = new Set(["node_modules", "dist", ".astro", "test-results"]);
const CODE = /\.(?:js|mjs|ts|astro)$/;

function codeIn(folder) {
  return readdirSync(join(ROOT, folder), { withFileTypes: true }).flatMap((entry) => {
    const path = `${folder}/${entry.name}`;
    if (entry.isDirectory()) return SKIPPED.has(entry.name) ? [] : codeIn(path);
    return CODE.test(entry.name) ? [path] : [];
  });
}

export function importsOf(code) {
  const written = /(?:(?<!["'])\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(["'])([^"'\n]+)\1/g;
  return [...code.matchAll(written)].map(([, , name]) => name);
}

function kindOf(file, name) {
  if (name.startsWith("node:")) return "node";
  if (!name.startsWith(".")) return "package";
  return relative(ROOT, join(ROOT, dirname(file), name)).split(/[\\/]/)[0];
}

const MAY_USE = {
  core: ["core"],
  cli: ["cli", "core", "content", "node"],
  site: ["site", "core", "content", "config.json", "tests", "node", "package"],
  "site/src": ["site", "core", "content", "config.json", "node", "package"],
};

for (const [folder, allowed] of Object.entries(MAY_USE)) {
  test(`${folder}/ only imports from ${allowed.join(", ")}`, () => {
    const wrong = codeIn(folder).flatMap((file) =>
      importsOf(readFileSync(join(ROOT, file), "utf8")).filter((name) => !allowed.includes(kindOf(file, name))).map((name) => `${file} imports ${name}`));
    assert.deepEqual(wrong, []);
  });
}

const SCRIPTS = "site/src/scripts";
const importedBy = (file) => importsOf(readFileSync(join(ROOT, file), "utf8")).filter((name) => name.startsWith(".")).map((name) => join(dirname(file), name));
const scriptsIn = (folder) => codeIn(`${SCRIPTS}/${folder}`);

test("the gallery and the maker do not know each other, and what they share knows neither", () => {
  const enters = (file, folder) => importedBy(file).some((path) => `${path}/`.startsWith(`${SCRIPTS}/${folder}/`));
  const shared = readdirSync(join(ROOT, SCRIPTS)).filter((name) => CODE.test(name)).map((name) => `${SCRIPTS}/${name}`);
  assert.ok(shared.length && scriptsIn("gallery").length && scriptsIn("maker").length);
  assert.deepEqual([
    ...scriptsIn("gallery").filter((file) => enters(file, "maker")),
    ...scriptsIn("maker").filter((file) => enters(file, "gallery")),
    ...shared.filter((file) => enters(file, "gallery") || enters(file, "maker")),
  ], []);
});

test("nothing a browser loads leads to the specimens", () => {
  const code = new Set(codeIn("site/src").concat(codeIn("core")));
  const reached = new Map();
  const follow = (file, from) => {
    if (reached.has(file)) return;
    reached.set(file, from);
    for (const path of importedBy(file)) for (const end of ["", ".ts", "/index.ts"]) if (code.has(path + end)) follow(path + end, file);
  };
  for (const file of codeIn(SCRIPTS)) follow(file, "");
  assert.ok(reached.has("site/src/styles.ts"));
  assert.equal(reached.get("site/src/gallery.ts"), undefined, "imports gallery.ts, which holds every specimen");
});

test("every way of importing is seen", () => {
  assert.deepEqual(importsOf(`import a from "./a.js";\nimport "./b.js";\nexport * from './c.js';\nconst d = await import("./d.js");\nimport {\n  e,\n} from "e";\nconst sides = ["from", "to"];`), ["./a.js", "./b.js", "./c.js", "./d.js", "e"]);
});

test("content/ holds no code", () => assert.deepEqual(codeIn("content"), []));

test("running the command from GitHub installs nothing else", () => {
  const root = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
  for (const field of ["dependencies", "devDependencies", "optionalDependencies", "peerDependencies", "workspaces"]) assert.equal(root[field], undefined, field);
  for (const script of ["preinstall", "install", "postinstall", "prepack", "prepare", "build"]) assert.equal(root.scripts[script], undefined, `npm installs everything first when there is a "${script}" script`);
});
