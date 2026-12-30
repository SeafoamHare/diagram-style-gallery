import type { Page } from "playwright/test";
import { copiedBy, expect, fromMenu, markup, picture, styleInUse, test } from "./helpers";

test.use({ locale: "en-US" });

const chineseLeft = (page: Page) => page.evaluate(() => {
  const chinese = /[\u4e00-\u9fff]/;
  const found = new Set<string>();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const { data, parentElement: el } = walker.currentNode as Text;
    if (chinese.test(data) && el && !el.closest("script, style, .footer-styles, #btnLang") && el.getClientRects().length) found.add(data.trim());
  }
  for (const el of document.querySelectorAll("[title], [aria-label], [placeholder], [alt]")) {
    for (const name of ["title", "aria-label", "placeholder", "alt"]) {
      if (chinese.test(el.getAttribute(name) || "") && !el.closest("#btnLang")) found.add(`${name}: ${el.getAttribute(name)}`);
    }
  }
  return [...found];
});
const allEnglish = (page: Page) => expect.poll(() => chineseLeft(page)).toEqual([]);

test("the gallery and a style", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("h1")).toHaveText("幾行字，變成好看的流程圖");
  await page.locator("#btnLang", { hasText: "View in English" }).click();
  await expect(page.locator(".card").first()).toBeVisible();
  await allEnglish(page);
  await page.goto("./#style/explore");
  await page.click("#sideMore summary");
  await allEnglish(page);
  const sample = page.frameLocator("#inspectorStageWrap iframe").locator("body");
  await expect(sample.locator("svg").first()).toBeVisible();
  await expect(sample).not.toHaveText(/[\u4e00-\u9fff]/, { useInnerText: true });
  await page.goto("./#compare/braun,crt");
  await expect(page.locator("#compareModal.open")).toBeVisible();
  await allEnglish(page);
});

test("drawing, its advanced settings and the submission form", async ({ page }) => {
  await page.goto("./#composer");
  await page.click("#moreMenu > summary");
  await allEnglish(page);
  await page.click("#advanced > summary");
  await page.click(".mine-help summary");
  for (let i = 0; i < 5; i++) await page.locator(".layer-head").nth(i).click();
  await expect(page.locator(".layer-body")).toHaveCount(5);
  await allEnglish(page);
  await page.click('#mainColor [data-main="#b3261e"]');
  await fromMenu(page, "#btnCompSubmit");
  await expect(page.locator("#submitDialog")).toBeVisible();
  await allEnglish(page);
});

test("the sample speaks the language of the page", async ({ page }) => {
  await page.goto("./#composer");
  await expect(picture(page)).toContainText("Customer orders");
  await page.click("#btnLang");
  await expect(picture(page)).toContainText("客戶下單");
});

test("a style has an English page of its own, which leads to the English site and to the Chinese page", async ({ page, request, baseURL }) => {
  const html = await (await request.get("./en/styles/blueprint.html")).text();
  expect(html).toContain('<html lang="en">');
  expect(html).toContain('hreflang="zh-Hant" href="https://seafoamhare.github.io/diagram-style-gallery/styles/blueprint.html"');
  expect(html.replace(">中文</a>", "")).not.toMatch(/[\u4e00-\u9fff]/);
  await page.goto("./en/#style/blueprint");
  expect(await copiedBy(page, () => page.click("#btnInspShare"))).toBe(`${baseURL}en/styles/blueprint.html`);
  await page.goto("./en/styles/blueprint.html");
  await expect(page.locator("figure img").first()).toHaveJSProperty("naturalWidth", 960);
  await page.click('nav a[lang="zh-Hant"]');
  await expect(page.locator("h1")).toContainText("工程藍圖");
  await page.click('nav a[lang="en"]');
  await page.click(".cta");
  await expect(page).toHaveURL(`${baseURL}en/#composer`);
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "blueprint");
  await expect(page.locator("#btnCompPng")).toHaveText("Download PNG");
});

test("how to submit a style is explained on the page, in its language", async ({ page }) => {
  const guide = page.locator("#submitGuide");
  await page.goto("./");
  const opener = page.locator(".card-invite [data-submit-guide]");
  await opener.click();
  await expect(guide).toContainText("按「更多」裡的「投稿到圖鑑」");
  await expect(guide.getByRole("link", { name: "免費註冊" })).toHaveAttribute("href", "https://github.com/signup");
  await expect(guide.getByRole("button", { name: "關閉" })).toBeFocused();
  await guide.getByRole("button", { name: "關閉" }).click();
  await expect(guide).toBeHidden();
  await expect(opener).toBeFocused();
  await page.click("#btnLang");
  await page.locator(".site-footer [data-submit-guide]").click();
  await expect(guide).toContainText("Choose “Submit to the gallery” under “More”");
  await expect(guide).not.toContainText(/\p{Script=Han}/u);
  await page.keyboard.press("Escape");
  await expect(guide).toBeHidden();
  await page.goto("./en/");
  await page.locator(".card-invite [data-submit-guide]").click();
  await expect(guide).not.toContainText(/\p{Script=Han}/u);
  await guide.getByRole("button", { name: "Start building" }).click();
  await expect(guide).toBeHidden();
  await expect(page).toHaveURL(/#composer$/);
  await expect(page.locator("#mineSource")).toBeVisible();
  await page.click('#mainColor [data-main="#b3261e"]');
  const changed = await markup(page);
  await page.goto("./en/templates.html");
  await page.goto("./en/");
  await expect(page.locator(".card-invite .hole")).toHaveCount(4);
  await expect(page.locator(".card-invite .screw")).toHaveCount(0);
  await page.locator(".card-invite [data-start-composer]").click();
  await expect(page.locator('#mainColor [aria-pressed="true"]')).toHaveAttribute("data-main", "");
  expect(await markup(page)).not.toBe(changed);
});
