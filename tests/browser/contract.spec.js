import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { boxes, downloadedBy, expect, fromMenu, picture, source, stored, styleInUse, test } from "./helpers.js";

const at = (name) => join(__dirname, "../contract", name);
const read = (name) => JSON.parse(readFileSync(at(name), "utf8"));
const RECORD = process.env.RECORD_CONTRACT === "1";
const PARTS = 4;

const DRAWN = "flowchart TD\n  start([開始]) --> a{有庫存？}\n  a -->|有| b[出貨]:::core\n  a -->|沒有| c[通知客戶]";
function addresses() {
  const links = Object.keys(read("links.json"));
  const settings = links.filter((link) => link.startsWith("#r/"));
  return [
    "", "#style/blueprint", "#style/blueprint/sequence", "#style/motion/flowchart", "#style/no-such-style",
    "#compare/blueprint,crt,mondrian/flowchart", "#compare/blueprint,crt",
    "#composer", "#composer/architecture", "#composer/mine/crt", "#composer/flowchart/matcha",
    "#template/leave-request", "#template/returns/matcha", "#template/no-such-template",
    `#draw/blueprint/${encodeURIComponent(DRAWN)}`, `#draw/blueprint-dark@a4/${encodeURIComponent(DRAWN)}`,
    "en/", "en/#style/swiss", "en/#template/returns/matcha", `en/#draw/swiss/${encodeURIComponent("A -> B\nB -> C")}`,
    "#r/garbage",
    ...settings.slice(0, 2), ...settings.slice(-11),
    ...links.filter((link) => link.startsWith("#draw/")),
  ];
}
const recorded = existsSync(at("opened.json")) ? read("opened.json") : {};
const all = RECORD ? [...new Set([...Object.keys(recorded), ...addresses()])] : Object.keys(recorded);

async function shown(page) {
  const { pathname, hash } = new URL(page.url());
  const seen = { address: `${pathname}${hash}` };
  if (await page.locator("#inspectorModal.open").count()) {
    return { ...seen, style: await page.locator("#inspectorTitle").textContent(), diagram: await page.locator("[data-insp-diag].active").getAttribute("data-insp-diag") };
  }
  if (await page.locator("#compareModal.open").count()) {
    return { ...seen, compared: await page.locator(".compare-cell [data-use]").evaluateAll((all) => all.map((b) => b.dataset.use)), diagram: await page.locator("#compareDiagramSwitch .active").getAttribute("data-cmp-diag") };
  }
  if (await page.locator("#galleryGrid").isVisible()) return { ...seen, view: "gallery" };
  const style = styleInUse(page);
  return { ...seen, view: "maker", text: (await source(page).isVisible()) ? await source(page).inputValue() : null, style: (await style.count()) ? await style.getAttribute("data-pick") : null, boxes: await boxes(page).count() };
}
const drawn = async (page) => createHash("sha256").update((await downloadedBy(page, () => fromMenu(page, "#btnCompSvg"))).text).digest("base64url").slice(0, 10);

for (let part = 0; part < PARTS; part++) {
  test(`addresses that were shared before still open the same, ${part + 1} of ${PARTS}`, async ({ visitor }, info) => {
    test.setTimeout(60000);
    const mine = all.filter((_, i) => i % PARTS === part);
    const now = {};
    for (const address of mine) {
      const page = await visitor({ locale: "zh-TW" });
      await page.goto(`/${address}`);
      if (RECORD) await page.waitForTimeout(500);
      else {
        const { picture: _, ...before } = recorded[address];
        await expect.poll(() => shown(page), { message: address.slice(0, 120) }).toEqual(before);
      }
      now[address] = await shown(page);
      if (now[address].view === "maker" && (await picture(page).count())) now[address].picture = await drawn(page);
      if (!RECORD) expect(now[address], address.slice(0, 120)).toEqual(recorded[address]);
      await page.context().close();
    }
    if (RECORD) writeFileSync(at(`opened-${part}.json`), JSON.stringify(now));
    expect(mine.length, info.title).toBeGreaterThan(0);
  });
}

test("what visitors saved in their browser before is still there", async ({ page }) => {
  const saved = read("saved-data.json");
  await page.addInitScript((data) => {
    if (sessionStorage.getItem("ready")) return;
    for (const [key, value] of Object.entries(data)) localStorage.setItem(key, value);
    sessionStorage.setItem("ready", "yes");
  }, saved);
  await page.goto("/#composer");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(source(page)).toHaveValue(JSON.parse(saved.dsg_my_diagram_v1).source);
  await expect(boxes(page)).toHaveCount(3);
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "mondrian");
  await expect(page.locator("#mainColorInput")).toHaveValue("#b3261e");
  await expect(page.locator("#stylePicker .pick").first()).toContainText("我的 Braun 德國功能主義");
  expect(JSON.parse(await stored(page, "dsg_my_diagram_v1"))).toMatchObject({ focus: "上課" });

  await page.click("#btnMineRestore");
  await expect(source(page)).toHaveValue("舊的第一張 -> 完成");

  await page.locator("#stylePicker .pick").first().click();
  await expect(page.locator("#mainColorInput")).toHaveValue("#5b3fa8");
  await page.click("#btnModeGallery");
  await expect(page.locator(".card .pill-custom")).toHaveCount(1);
  await page.click("#btnFavOnly");
  await expect(page.locator(".card:not(.card-invite) [data-fav]")).toHaveCount(1);
  await expect(page.locator('[data-fav="mondrian"]')).toBeVisible();
});

test("the language someone chose before is kept", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("dsg_lang_v1", "en"));
  await page.goto("/#composer");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("#btnLang")).toHaveText("中文");
});
