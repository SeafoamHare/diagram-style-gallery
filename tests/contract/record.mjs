import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { addresses, commands, drawings, links, newLinks } from "./collect.mjs";

const at = (name) => fileURLToPath(new URL(name, import.meta.url));
const recorded = (part) => (existsSync(at(`${part}.json`)) ? JSON.parse(readFileSync(at(`${part}.json`), "utf8")) : {});
const save = (part, seen) => { writeFileSync(at(`${part}.json`), `${JSON.stringify(seen, null, 1)}\n`); console.log(`✓ ${part}.json`); };

const PARTS = {
  drawings: () => save("drawings", drawings()),
  addresses: () => save("addresses", addresses()),
  commands: async () => save("commands", await commands()),
  links: () => {
    const kept = recorded("links");
    save("links", { ...kept, ...links(newLinks().filter((link) => !Object.hasOwn(kept, link))) });
  },
  opened: () => {
    const { status } = spawnSync("npx", ["playwright", "test", "-c", "tests/browser", "contract.spec", "-g", "addresses", "--trace", "off"], {
      cwd: at("../../"), stdio: "inherit", env: { ...process.env, RECORD_CONTRACT: "1" },
    });
    const pieces = readdirSync(at(".")).filter((name) => /^opened-\d+\.json$/.test(name)).sort();
    const seen = Object.assign({}, ...pieces.map((name) => JSON.parse(readFileSync(at(name), "utf8"))));
    for (const name of pieces) rmSync(at(name));
    if (status) process.exit(1);
    save("opened", Object.fromEntries(Object.entries(seen).sort(([a], [b]) => (a < b ? -1 : 1))));
  },
};
const asked = process.argv.slice(2);
const unknown = asked.filter((part) => !Object.hasOwn(PARTS, part));
if (unknown.length) {
  console.error(`Usage: node tests/contract/record.mjs [${Object.keys(PARTS).join("] [")}]\n"opened" needs Playwright and only runs when it is named.`);
  process.exit(2);
}
for (const part of asked.length ? asked : ["drawings", "addresses", "commands", "links"]) await PARTS[part]();
