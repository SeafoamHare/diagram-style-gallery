import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import type { Page } from "playwright/test";
import { boxes, downloadedBy, expect, fromMenu, picture, source, stored, styleInUse, takeLastOlder, test } from "./helpers";

const read = (name: string) => JSON.parse(readFileSync(new URL(`../../tests/contract/${name}`, import.meta.url), "utf8"));
const recorded: Record<string, Record<string, unknown>> = read("opened.json");
const PARTS = 4;

async function shown(page: Page, base: string) {
  const { pathname, hash } = new URL(page.url());
  const seen = { address: `/${pathname.slice(base.length)}${hash}` };
  if (await page.locator("#inspectorModal.open").count()) {
    return { ...seen, style: await page.locator("#inspectorTitle").textContent(), diagram: await page.locator("[data-insp-diag].active").getAttribute("data-insp-diag") };
  }
  if (await page.locator("#compareModal.open").count()) {
    return {
      ...seen,
      compared: await page.locator(".compare-cell [data-use]").evaluateAll((all) => all.map((b) => b.getAttribute("data-use"))),
      diagram: await page.locator("#compareDiagramSwitch .active").getAttribute("data-cmp-diag"),
    };
  }
  if (await page.locator("#galleryGrid").isVisible()) return { ...seen, view: "gallery" };
  const style = styleInUse(page);
  return {
    ...seen, view: "maker",
    text: (await source(page).isVisible()) ? await source(page).inputValue() : null,
    style: (await style.count()) ? await style.getAttribute("data-pick") : null,
    boxes: await boxes(page).count(),
  };
}
const drawn = async (page: Page) => createHash("sha256").update((await downloadedBy(page, () => fromMenu(page, "#btnCompSvg"))).text).digest("base64url").slice(0, 10);

for (let part = 0; part < PARTS; part++) {
  test(`addresses that were shared before still open the same, ${part + 1} of ${PARTS}`, async ({ visitor, baseURL }) => {
    test.setTimeout(60000);
    const base = new URL(String(baseURL)).pathname;
    const mine = Object.keys(recorded).filter((_, i) => i % PARTS === part);
    expect(mine.length).toBeGreaterThan(0);
    for (const address of mine) {
      const { picture: drawing, ...before } = recorded[address];
      const page = await visitor({ locale: "zh-TW" });
      await page.goto(`./${address}`);
      await expect.poll(() => shown(page, base), { message: address.slice(0, 120) }).toEqual(before);
      const hasPicture = before.view === "maker" && (await picture(page).count()) > 0;
      expect(hasPicture ? await drawn(page) : undefined, address.slice(0, 120)).toEqual(drawing);
      await page.context().close();
    }
  });
}

test("what visitors saved in their browser before is still there", async ({ page }) => {
  const saved = read("saved-data.json");
  await page.addInitScript((data) => {
    if (sessionStorage.getItem("ready")) return;
    for (const [key, value] of Object.entries(data as Record<string, string>)) localStorage.setItem(key, value);
    sessionStorage.setItem("ready", "yes");
  }, saved);
  await page.goto("./#composer");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(source(page)).toHaveValue(JSON.parse(saved.dsg_my_diagram_v1).source);
  await expect(boxes(page)).toHaveCount(3);
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "mondrian");
  await expect(page.locator("#mainColorInput")).toHaveValue("#b3261e");
  await expect(page.locator("#stylePicker .pick").first()).toContainText("我的 Braun 德國功能主義");
  expect(JSON.parse(await stored(page, "dsg_my_diagram_v1"))).toMatchObject({ focus: "上課" });

  await takeLastOlder(page);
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
  await page.goto("./#composer");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("#btnLang")).toHaveText("中文");
});
