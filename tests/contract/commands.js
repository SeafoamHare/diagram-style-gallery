import { execFile } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { availableParallelism, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { hash } from "./pages.js";

export const TOOL = fileURLToPath(new URL("../../cli/index.js", import.meta.url));

const ORDER = `---
title: Order
---
flowchart LR
  a[Order arrives] --> b{In stock?}
  b -->|yes| c[Ship it]:::core
  b -->|no| d[Tell the customer]
  style a fill:#f00
`;
const README = `# Project

\`\`\`mermaid
${ORDER}\`\`\`

- in a list:

  \`\`\`mermaid
  sequenceDiagram
    A->>B: hi
  \`\`\`

~~~mermaid
erDiagram
  A ||--o{ B : has
~~~
`;
const STEPS = "Customer orders -> In stock?\nIn stock? -> Ship it: yes\nIn stock? -> Tell the customer: no\nthanks!\n";
const files = { "order.mmd": ORDER, "steps.txt": STEPS, "README.md": README, "docs/a.mmd": ORDER, "docs/deep/b.mermaid": "graph TD\nA-->B", "docs/er.mmd": "erDiagram\nA ||--o{ B : has", "docs/node_modules/c.mmd": ORDER };

const COMMANDS = [
  { args: ["order.mmd"] },
  { args: ["steps.txt", "--style", "matcha"] },
  { args: ["order.mmd", "--json", "--link"] },
  { args: ["order.mmd", "-s", "swiss", "-c", "00857c", "-p", "16:9", "-o", "out"] },
  { args: ["order.mmd", "--color", "ffff00"] },
  { args: ["order.mmd", "--dark", "blueprint-dark"] },
  { args: ["docs", "--json"] },
  { args: ["docs", "--out", "pictures"] },
  { args: ["README.md"] },
  { args: ["README.md", "--write"] },
  { args: ["README.md", "--write", "--dark", "blueprint-dark", "--style", "blueprint", "--page", "a4"] },
  { args: ["README.md", "--write", "--check"] },
  { args: ["order.mmd", "--check", "--json"] },
  { args: ["-", "--style", "crt"], input: STEPS },
  { args: ["-", "--json", "--link"], input: STEPS },
  { args: ["-"], input: "flowchart LR\n  A[oops --> B" },
  { args: ["broken.mmd", "order.mmd"], files: { "broken.mmd": "flowchart LR\n  A --> B\n  B[oops --> C" } },
  { args: ["plain.mmd"], files: { "plain.mmd": "one\ntwo" } },
  { args: ["order.mmd"], files: { "order.svg": "<svg>drawn by hand</svg>" } },
  { args: ["order.mmd", "--style", "mine.json"], files: { "mine.json": JSON.stringify({ name: "Mine", recipe: { wallColor: "#fff7f0", inkColor: "#222222", accentColor: "#b3261e" } }) } },
  { args: ["order.mmd", "--style", "bad.json"], files: { "bad.json": JSON.stringify({ wallColor: "#fff7f0", inkColor: "red" }) } },
  { args: ["order.mmd", "--style", "no-such-style"] },
  { args: ["order.mmd", "--page", "a5"] },
  { args: ["order.mmd", "--color", "red"] },
  { args: ["missing.mmd"] },
  { args: ["order.mmd", "--write"] },
  { args: ["-", "--check"], input: STEPS },
  { args: [] },
  { args: ["--help"] },
  { args: ["--list"], mayGrow: true },
  { args: ["--list", "--json"], mayGrow: true },
].map((c) => ({ ...c, files: { ...files, ...c.files } }));

const LANGUAGES = { zh: "zh_TW.UTF-8", en: "C.UTF-8" };

function listFiles(folder, base = "") {
  return readdirSync(join(folder, base), { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((entry) => {
    const path = `${base}${entry.name}`;
    return entry.isDirectory() ? listFiles(folder, `${path}/`) : [path];
  });
}

export async function runCommand({ args, input = "", files: given }, lang, tool = TOOL) {
  const cwd = mkdtempSync(join(tmpdir(), "dsg-contract-"));
  try {
    for (const [name, text] of Object.entries(given)) {
      mkdirSync(dirname(join(cwd, name)), { recursive: true });
      writeFileSync(join(cwd, name), text);
    }
    const { code, out, err } = await new Promise((resolve) => {
      const child = execFile(process.execPath, [tool, ...args], { cwd, env: { PATH: process.env.PATH, LC_ALL: LANGUAGES[lang] }, maxBuffer: 1e8 }, (error, stdout, stderr) => resolve({ code: error ? error.code : 0, out: stdout, err: stderr }));
      child.stdin.on("error", () => {});
      child.stdin.end(input);
    });
    const written = {};
    for (const name of listFiles(cwd)) {
      const text = readFileSync(join(cwd, name), "utf8");
      if (given[name] !== text) written[name] = name.endsWith(".svg") ? hash(text) : text;
    }
    return { code, out: out.replace(/<svg[\s\S]*<\/svg>/, (svg) => `<svg ${hash(svg)}>`), err, written };
  } finally { rmSync(cwd, { recursive: true }); }
}

export async function commands(tool = TOOL) {
  const queue = COMMANDS.flatMap((c, i) => Object.keys(LANGUAGES).map((lang) => ({ ...c, lang, key: `${i + 1}. ${c.args.join(" ") || "(nothing)"} [${lang}]` })));
  const seen = {};
  await Promise.all(Array.from({ length: Math.max(2, availableParallelism()) }, async () => {
    for (let c = queue.shift(); c; c = queue.shift()) {
      const result = await runCommand(c, c.lang, tool);
      seen[c.key] = c.mayGrow ? { ...result, out: result.out.split("\n") } : result;
    }
  }));
  return seen;
}
