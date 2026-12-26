import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { type Page, type TestInfo } from "playwright/test";
import { boxes, downloadedBy, expect, fromMenu, source, styleInUse, test } from "./helpers";

const TOOL = fileURLToPath(new URL("../../cli/index.js", import.meta.url));
const run = (...args: string[]) => execFileSync(process.execPath, [TOOL, ...args], { encoding: "utf8" });
const STYLES: string[] = JSON.parse(run("--list", "--json")).map((s: { id: string }) => s.id);
const TEXT = `flowchart LR
  user([顧客]) -->|"R&D <a>"| gw["API 'gateway' 😀"]
  subgraph core ["訂單 & 付款"]
    subgraph inner [內層]
      order{有貨？}:::core -->|有| pay[[付款]]
    end
    order ==> db[(庫存)]
  end
  gw --> core
  pay -.-> bank{{銀行}}:::ext
  db --> gw`;

async function expectSame(page: Page, info: TestInfo, id: string, sourceFile: string) {
  const samePicture = (svg: string) => svg.replace(/dsg-[a-z0-9]+-/g, "id-");
  await page.click(`[data-pick="${id}"]`);
  await expect(styleInUse(page)).toHaveAttribute("data-pick", id);
  const site = await downloadedBy(page, () => fromMenu(page, "#btnCompSvg"));
  run(sourceFile, "--style", id, "--out", info.outputPath(id));
  const command = readFileSync(join(info.outputPath(id), "diagram.svg"), "utf8");
  expect(samePicture(command) === samePicture(site.text), `${id} looks the same`).toBe(true);
}

async function write(page: Page, info: TestInfo, name: string, text: string) {
  const file = info.outputPath(name);
  writeFileSync(file, text);
  await page.goto("./#composer");
  await source(page).fill(text);
  return file;
}

const PARTS = 3;
for (let part = 0; part < PARTS; part++) {
  test(`the command draws what the site draws, in every style (${part + 1} of ${PARTS})`, async ({ page }, info) => {
    test.slow();
    const file = await write(page, info, "diagram.mmd", TEXT);
    await expect(boxes(page)).toHaveCount(6);
    for (const id of STYLES.filter((_, i) => i % PARTS === part)) await expectSame(page, info, id, file);
  });
}

test("the command draws what the site draws, for a few plain steps", async ({ page }, info) => {
  const file = await write(page, info, "diagram.txt", "下單\n出貨");
  await expect(boxes(page)).toHaveCount(2);
  await expectSame(page, info, "swiss", file);
});
