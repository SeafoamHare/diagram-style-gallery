import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

const TOOL = fileURLToPath(new URL("../../cli/index.js", import.meta.url));
const dir = mkdtempSync(join(tmpdir(), "dsg-"));
after(() => rmSync(dir, { recursive: true }));

let count = 0;
function project(files) {
  const cwd = join(dir, String(count++));
  mkdirSync(cwd);
  const put = (name, text) => { mkdirSync(dirname(join(cwd, name)), { recursive: true }); writeFileSync(join(cwd, name), text); };
  for (const [name, text] of Object.entries(files)) put(name, text);
  return {
    put,
    has: (name) => { try { return statSync(join(cwd, name)).isFile(); } catch { return false; } },
    read: (name) => readFileSync(join(cwd, name), "utf8"),
    list: (sub = ".") => readdirSync(join(cwd, sub)).sort(),
    run: (args, { input = "", lang = "C.UTF-8" } = {}) => {
      const r = spawnSync(process.execPath, [TOOL, ...args], { cwd, input, encoding: "utf8", env: { PATH: process.env.PATH, LC_ALL: lang } });
      return { code: r.status, out: r.stdout, err: r.stderr, json: () => JSON.parse(r.stdout) };
    },
  };
}
const FLOW = "flowchart LR\n  a[下單] --> b{有貨？}\n  b -->|有| c[出貨]\n  style a fill:#f00\n";

test("a folder becomes SVG files next to the sources, and only changes are written", () => {
  const p = project({ "docs/order.mmd": FLOW, "docs/deep/er.mermaid": "graph TD\nA-->B", "docs/rel.mmd": "erDiagram\nA ||--o{ B : has", "docs/notes.txt": "a\nb", "docs/node_modules/x.mmd": FLOW });
  const first = p.run(["docs", "--json"]);
  assert.equal(first.code, 0, first.err);
  assert.deepEqual(first.json().results.map((r) => [r.source, r.status]), [["docs/deep/er.mermaid", "written"], ["docs/order.mmd", "written"], ["docs/rel.mmd", "skipped"]]);
  assert.equal(first.json().results[1].ignoredLines, 1);
  const svg = p.read("docs/order.svg");
  assert.match(svg, /^<svg width="\d+" height="\d+" viewBox=/);
  assert.match(svg, /下單/);
  assert.equal(svg.match(/<!-- Made with https:\/\/seafoamhare\.github\.io\/diagram-style-gallery\/ -->/g).length, 1);
  assert.doesNotMatch(svg, /data-node|data-layer|cursor:pointer|undefined|NaN/);
  assert.deepEqual(p.list("docs"), ["deep", "node_modules", "notes.txt", "order.mmd", "order.svg", "rel.mmd"]);

  assert.match(p.run(["docs"]).out, /order\.svg \(unchanged\)/);
  assert.equal(p.run(["docs", "--check"]).code, 0);
  p.put("docs/order.svg", svg.replace(/\n/g, "\r\n"));
  assert.equal(p.run(["docs", "--check"]).code, 0, "line endings of a Windows checkout do not count as a change");
  p.put("docs/order.mmd", FLOW.replace("下單", "訂購"));
  const stale = p.run(["docs", "--check", "--json"]);
  assert.equal(stale.code, 1);
  assert.equal(stale.json().results[1].status, "stale");
  assert.match(p.read("docs/order.svg"), /下單/, "--check writes nothing");
});

test("a broken source names its line and does not stop the others", () => {
  const p = project({ "a.mmd": "flowchart LR\nA-->B\nB[oops-->C", "b.mmd": FLOW, "steps.mmd": "one\ntwo" });
  const r = p.run(["a.mmd", "b.mmd", "steps.mmd"]);
  assert.equal(r.code, 1);
  assert.match(r.err, /a\.mmd:3: Unclosed/);
  assert.match(r.err, /steps\.mmd:1: does not start with flowchart/);
  assert.ok(p.has("b.svg") && !p.has("a.svg") && !p.has("steps.svg"));
  assert.match(p.run(["a.mmd"], { lang: "zh_TW.UTF-8" }).err, /a\.mmd:3: 括號或引號沒有收尾/);
  p.put("rel.mmd", "erDiagram\nA ||--o{ B : has");
  assert.equal(p.run(["rel.mmd"]).code, 1, "a file asked for by name is not skipped");
});

test("plain steps, standard input and edit links", () => {
  const p = project({ "steps.txt": "下單\n如果有貨就出貨，否則通知客戶" });
  assert.equal(p.run(["steps.txt"]).code, 0);
  assert.match(p.read("steps.svg"), /通知客戶/);
  const piped = p.run(["-", "--style", "crt"], { input: FLOW });
  assert.match(piped.out, /^<svg [\s\S]*<\/svg>\n$/);
  const { ok, svg, edit } = p.run(["-", "--json", "--link"], { input: FLOW }).json();
  assert.ok(ok && svg.startsWith("<svg "));
  const [, , diagram, values, source] = JSON.parse(Buffer.from(edit.split("#r/")[1], "base64url").toString());
  assert.deepEqual([diagram, values.length, source], [3, 28, FLOW]);
  const bad = p.run(["-", "--json"], { input: "erDiagram" });
  assert.equal(bad.code, 1);
  assert.equal(bad.json().error.code, "unsupported");
  const big = p.run(["-", "--json", "--link"], { input: `${FLOW}%% ${"x".repeat(20001)}` });
  assert.equal(big.json().edit, null, "a link that would lose text is not offered");
});

test("styles come from an id, a recipe file or a share link, with an own main colour", () => {
  const p = project({ "a.mmd": FLOW });
  const draw = (...args) => { const r = p.run(["-", ...args], { input: FLOW }); assert.equal(r.code, 0, r.err); return r; };
  const { edit, svg } = draw("--style", "mondrian", "--color", "#00857C", "--json", "--link").json();
  assert.match(svg, /#00857c/);
  assert.equal(draw("--style", edit).out, svg);
  const styles = p.run(["--list", "--json"]).json();
  assert.equal(styles.length, 53);
  for (const { id } of styles) assert.doesNotMatch(draw("--style", id).out, /undefined|NaN/, id);
  assert.match(draw("--style", "swiss", "--color", "fff8e0").err, /hard to see/);
  const recipe = { wallColor: "#101820", inkColor: "#ffffff" };
  p.put("house.json", JSON.stringify(recipe));
  assert.match(draw("--style", "house.json").out, /#101820/);
  p.put("house.json", JSON.stringify({ name: "House", recipe: { ...recipe, wallColor: "red\"/><script>" } }));
  assert.match(p.run(["a.mmd", "--style", "house.json"]).err, /invalid fields: wallColor/);
});

test("a document gives one picture per Mermaid block, with a dark version for dark readers", () => {
  const p = project({ "docs/guide.md": `# Guide\n\`\`\`mermaid\n---\ntitle: The "big" one\n---\n${FLOW}\`\`\`\n1. list\n   ~~~mermaid\n   sequenceDiagram\n     A->>B: hi\n   ~~~\n\`\`\`mermaid\nerDiagram\n\`\`\`\n\`\`\`js\nflowchart\n\`\`\`\n` });
  const r = p.run(["docs/guide.md", "--dark", "terminal"]);
  assert.equal(r.code, 0, r.err);
  assert.deepEqual(p.list("docs"), ["guide-1-dark.svg", "guide-1.svg", "guide-2-dark.svg", "guide-2.svg", "guide.md"]);
  assert.match(r.out, /<source media="\(prefers-color-scheme: dark\)" srcset="guide-1-dark\.svg">\s+<img alt="The &quot;big&quot; one" src="guide-1\.svg">/);
  assert.equal(r.out.match(/guide\.md:17: skipped/g).length, 1, "what cannot be drawn is said once, with its line in the document");
  assert.notEqual(p.read("docs/guide-1.svg").match(/id="(dsg-\w+)/)[1], p.read("docs/guide-1-dark.svg").match(/id="(dsg-\w+)/)[1], "both fit in one page");
  assert.equal(p.run(["docs/guide.md", "--dark", "terminal", "--check"]).code, 0);
  assert.match(p.run(["docs/guide.md", "--out", "img"]).out, /!\[The "big" one\]\(\.\.\/img\/guide-1\.svg\)/);
  p.put("bad.md", "text\n\n```mermaid\nflowchart LR\na --> b[oops\n```\n");
  const bad = p.run(["bad.md"]);
  assert.deepEqual([bad.code, /bad\.md:5: Unclosed/.test(bad.err)], [1, true], bad.err);
});

test("it refuses to overwrite work that is not its own, or to guess", () => {
  const p = project({ "a.mmd": FLOW, "a.svg": "<svg>drawn by hand</svg>", "x/b.mmd": FLOW, "y/b.mmd": FLOW, "a.txt": "a\nb", "doc.md": "# hi" });
  const r = p.run(["a.mmd"]);
  assert.equal(r.code, 1);
  assert.match(r.err, /not made by this tool/);
  assert.equal(p.read("a.svg"), "<svg>drawn by hand</svg>");
  assert.equal(p.run(["a.mmd", "--out", "img"]).code, 0);
  assert.ok(p.has("img/a.svg"));
  assert.equal(p.run([".", "--out", "all"]).code, 0);
  assert.ok(p.has("all/x/b.svg") && p.has("all/y/b.svg"));
  for (const args of [[], ["nope.mmd"], ["a.mmd", "--style", "nope"], ["a.mmd", "--color", "teal"], ["a.mmd", "--typo"], ["a.mmd", "a.txt"], ["x/b.mmd", "y/b.mmd", "--out", "o"], ["doc.md"], ["a.svg"], ["-", "--check"], ["-", "--dark", "crt"], ["a.mmd", "--dark", "nope"], ["a.mmd", "--style", "https://x/#r/broken"]]) {
    const bad = p.run(args);
    assert.equal(bad.code, 2, args.join(" "));
    assert.ok(bad.err && !/\n\s+at /.test(bad.err), `${args.join(" ")}: a message, not a stack trace`);
  }
  assert.ok(!p.has("o/b.svg"));
});

test("--write puts pictures into a document and keeps their names when blocks move", () => {
  const order = "```mermaid\n---\ntitle: Order system\n---\nflowchart LR\n  A[Order (new)] --> B[Ship]\n```";
  const login = "```mermaid\nflowchart LR\n  C --> D\n```";
  const p = project({ "README.md": `# Hi\n\n${order}\n\n1. Then\n\n${login.replace(/^/gm, "   ")}\n\nThe end.\n` });
  assert.equal(p.run(["README.md", "--write", "--out", "docs"]).code, 0);
  assert.deepEqual(p.list("docs"), ["README-2.svg", "README-order-system.svg"]);
  const written = p.read("README.md");
  assert.match(written, /\[!\[Order system\]\(docs\/README-order-system\.svg\)\]\(https:\/\/seafoamhare\.github\.io\/diagram-style-gallery\/#draw\/blueprint\/[^\s()]+\)/);
  assert.ok(written.includes(order) && written.includes(login.replace(/^/gm, "   ")), "the source is still there");
  assert.match(written, /\nThe end\.\n$/);

  assert.equal(p.run(["README.md", "--write", "--out", "docs", "--check"]).code, 0);
  assert.equal(p.read("README.md"), written);
  p.put("README.md", `${login}\n\n${written.replace("B[Ship]", "B[Send]")}`);
  assert.equal(p.run(["README.md", "--write", "--out", "docs", "--check"]).code, 1);
  assert.equal(p.run(["README.md", "--write", "--out", "docs", "--dark", "blueprint-dark"]).code, 0);
  assert.match(p.read("docs/README-order-system.svg"), /Send/);
  assert.ok(p.has("docs/README-1.svg") && p.has("docs/README-order-system-dark.svg"));
  assert.equal(p.read("README.md").match(/<!-- diagram /g).length, 3);

  assert.equal(p.run(["docs", "--write"]).code, 2);
  p.run(["README.md", "--write", "--out", "docs", "--page", "16:9"]);
  assert.match(p.read("docs/README-order-system.svg"), /viewBox="0 0 880 495"/);
  assert.match(p.read("README.md"), /#draw\/blueprint@16:9\//);
  assert.equal(p.run(["README.md", "--page", "letter"]).code, 2);
});

const BLOCK = (from, to) => `\`\`\`mermaid\nflowchart LR\n  ${from} --> ${to}\n\`\`\`\n`;

test("a copied block gets a name and a picture of its own", () => {
  const p = project({ "a.md": BLOCK("A", "B") });
  assert.equal(p.run(["a.md", "--write"]).code, 0);
  const once = p.read("a.md");
  p.put("a.md", `${once}\n${once.replace("  A --> B", "  C --> D")}`);
  assert.equal(p.run(["a.md", "--write", "--check"]).code, 1);
  assert.equal(p.run(["a.md", "--write"]).code, 0);
  assert.deepEqual(p.list(), ["a-1.svg", "a-2.svg", "a.md"]);
  assert.match(p.read("a.md"), /<!-- diagram 1 -->[\s\S]*A --> B[\s\S]*<!-- diagram 2 -->\n\[!\[a-2\]\(a-2\.svg\)[\s\S]*C --> D/);
  assert.equal(p.run(["a.md", "--write", "--check"]).code, 0);

  p.put("a.md", `${BLOCK("X", "Y")}\n${p.read("a.md")}`);
  assert.equal(p.run(["a.md", "a.md", "--json"]).json().results.length, 3, "a file that is named twice is drawn once");
  p.put("b.md", `<!-- diagram 1 -->\n${BLOCK("A", "B")}\n${BLOCK("C", "D")}<!-- /diagram -->\n`);
  p.run(["b.md", "--write"]);
  assert.match(p.read("b.md"), /A --> B[\s\S]*<!-- \/diagram -->\n\n<!-- diagram 2 -->[\s\S]*C --> D/);
});

test("an example inside a longer fence is left alone", () => {
  const example = `\`\`\`\`md\n${BLOCK("A", "B")}\`\`\`\`\n`;
  const p = project({ "a.md": `${example}\n${BLOCK("E", "F")}`, "b.md": example });
  assert.equal(p.run(["a.md", "--write"]).code, 0);
  assert.ok(p.read("a.md").startsWith(example));
  assert.deepEqual(p.list(), ["a-1.svg", "a.md", "b.md"]);
  assert.equal(p.run(["b.md"]).code, 2);
});

test("a document does not show a picture that was refused", () => {
  const p = project({ "a.md": BLOCK("A", "B"), "a-1-dark.svg": "<svg>drawn by hand</svg>" });
  assert.equal(p.run(["a.md", "--write", "--dark", "crt"]).code, 1);
  assert.equal(p.read("a.md"), BLOCK("A", "B"));
  assert.doesNotMatch(p.run(["a.md", "--dark", "crt", "--json"]).out, /"embed"/);
});

test("the address of a picture works whatever its file is called", () => {
  const p = project({ "C#?.md": BLOCK("A", "B") });
  p.run(["C#?.md", "--write"]);
  assert.match(p.read("C#?.md"), /\]\(C%23%3F-1\.svg\)/);
});
