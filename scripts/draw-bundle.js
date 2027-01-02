import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = new URL("../", import.meta.url);
export const TARGET = new URL("../skills/styled-diagrams/scripts/draw.mjs", import.meta.url);
const ENTRY = "cli/index.js";
const FILE_ACCESS = "cli/files.js";
const NOTICES = ["LICENSE", "LICENSES/diagram-design-MIT.txt"];

const read = (path) => readFileSync(new URL(path, ROOT), "utf8").replace(/\r\n/g, "\n");
const isFolder = (path) => statSync(new URL(path, ROOT)).isDirectory();

const folder = (path) => new URL(path ? `${path}/` : "./", ROOT);

function expand(pattern) {
  if (pattern.startsWith("!") || pattern.split("/").some((part) => part !== "*" && /[*?[\]{}]/.test(part))) {
    throw new Error(`draw.mjs cannot follow "${pattern}" in the files of package.json: use * only as a whole part of a path`);
  }
  const walk = (path, rest) => {
    if (!rest.length) return isFolder(path) ? readdirSync(folder(path)).sort().flatMap((name) => walk(`${path}/${name}`, [])) : [path];
    const [part, ...more] = rest;
    const names = part === "*" ? readdirSync(folder(path)).sort() : [part];
    return names.map((name) => (path ? `${path}/${name}` : name)).filter((next) => existsSync(new URL(next, ROOT))).flatMap((next) => walk(next, more));
  };
  const found = walk("", pattern.split("/"));
  if (!found.length) throw new Error(`"${pattern}" in the files of package.json matches no file`);
  return found;
}

export function dataFiles(files = JSON.parse(read("package.json")).files) {
  return files.flatMap(expand).filter((path) => path.endsWith(".json") && (path === "config.json" || path.startsWith("content/")));
}

function fileAccess() {
  const files = Object.fromEntries(dataFiles().map((path) => [path, JSON.stringify(JSON.parse(read(path)))]));
  return `const FILES = ${JSON.stringify(files)};

export function readText(path) {
  if (!Object.hasOwn(FILES, path)) throw new Error(\`\${path} is not in draw.mjs\`);
  return FILES[path];
}

export const listFolder = (path) => Object.keys(FILES).filter((name) => name.startsWith(\`\${path}/\`)).map((name) => name.slice(path.length + 1)).filter((name) => !name.includes("/"));
`;
}

const IMPORT = /^import \{([^}]*)\} from "([^"]+)";$/gm;
const DECLARED = /^export ((?:async )?function\*? |class |const )([\w$]+)/gm;
const LISTED = /^export \{([^}]*)\};$/gm;
const names = (list) => list.split(",").map((one) => one.trim()).filter(Boolean).map((one) => one.split(/\s+as\s+/));
const builtin = (spec) => spec.replace(/\W/g, "_");

function resolve(spec, from) {
  if (spec.startsWith("node:")) return spec;
  if (!spec.startsWith(".")) throw new Error(`${from} imports ${spec}, which draw.mjs cannot carry`);
  return new URL(spec, new URL(from, ROOT)).href.slice(ROOT.href.length);
}

function modulesFrom(entry) {
  const order = [];
  const sources = {};
  const visit = (path, trail) => {
    if (trail.includes(path)) throw new Error(`Imports go round in a circle: ${[...trail, path].join(" -> ")}`);
    if (sources[path] !== undefined) return;
    const source = path === FILE_ACCESS ? fileAccess() : read(path);
    sources[path] = source;
    for (const [, , spec] of source.matchAll(IMPORT)) if (!spec.startsWith("node:")) visit(resolve(spec, path), [...trail, path]);
    order.push(path);
  };
  visit(entry, []);
  return order.map((path) => ({ path, source: sources[path] }));
}

function wrap({ path, source }, idOf, builtins) {
  const exported = [];
  const body = source
    .replace(/^#!.*\n/, "")
    .replace(IMPORT, (_, list, spec) => {
      const from = resolve(spec, path);
      if (from.startsWith("node:")) builtins.add(from);
      const target = from.startsWith("node:") ? builtin(from) : idOf[from];
      return `const { ${names(list).map(([name, local]) => (local ? `${name}: ${local}` : name)).join(", ")} } = ${target};`;
    })
    .replace(DECLARED, (_, kind, name) => { exported.push([name]); return `${kind}${name}`; })
    .replace(LISTED, (_, list) => { exported.push(...names(list).map(([local, name]) => (name ? [name, local] : [local]))); return ""; });
  const left = body.match(/^\s*(?:import|export)\s.*$|import\.meta/m);
  if (left) throw new Error(`${path}: draw.mjs cannot carry "${left[0].trim()}"`);
  const returned = exported.map(([name, local]) => (local ? `${name}: ${local}` : name)).join(", ");
  return `const ${idOf[path]} = (() => {\n${body.trimEnd()}\n${returned ? `return { ${returned} };\n` : ""}})();\n`;
}

export function drawBundle() {
  const modules = modulesFrom(ENTRY);
  const idOf = Object.fromEntries(modules.map(({ path }, i) => [path, `dsgModule${i}`]));
  const builtins = new Set();
  const wrapped = modules.map((one) => wrap(one, idOf, builtins));
  const notices = NOTICES.map((path) => `/*\n${read(path).trimEnd()}\n*/\n`);
  const imports = [...builtins].sort().map((spec) => `import * as ${builtin(spec)} from "${spec}";\n`);
  return ["#!/usr/bin/env node\n", ...notices, ...imports, "\n", wrapped.join("\n")].join("");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  mkdirSync(new URL(".", TARGET), { recursive: true });
  writeFileSync(TARGET, drawBundle());
}
