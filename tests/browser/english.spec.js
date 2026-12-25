import { expect, fromMenu, picture, test } from "./helpers.js";

test.use({ locale: "en-US" });

// Everything visible or read out that is still Chinese, except where Chinese belongs.
const chineseLeft = (page) => page.evaluate(() => {
  const chinese = /[\u4e00-\u9fff]/;
  const found = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const { data, parentElement: el } = walker.currentNode;
    if (chinese.test(data) && !el.closest("script, style, .card-en, .footer-styles, #btnLang") && el.getClientRects().length) found.add(data.trim());
  }
  for (const el of document.querySelectorAll("[title], [aria-label], [placeholder], [alt]")) {
    for (const name of ["title", "aria-label", "placeholder", "alt"]) {
      if (chinese.test(el.getAttribute(name) || "") && !el.closest("#btnLang")) found.add(`${name}: ${el.getAttribute(name)}`);
    }
  }
  return [...found];
});
const allEnglish = (page) => expect.poll(() => chineseLeft(page)).toEqual([]);

test("the gallery and a style", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".card").first()).toBeVisible();
  await allEnglish(page);
  await page.goto("/#style/explore");
  await page.click("#sideMore summary");
  await allEnglish(page);
  const sample = page.frameLocator("#inspectorStageWrap iframe").locator("body");
  await expect(sample.locator("svg").first()).toBeVisible();
  await expect(sample).not.toHaveText(/[\u4e00-\u9fff]/, { useInnerText: true });
  await page.goto("/#compare/braun,crt");
  await expect(page.locator("#compareModal.open")).toBeVisible();
  await allEnglish(page);
});

test("drawing, its advanced settings and the submission form", async ({ page }) => {
  await page.goto("/#composer");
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
  await page.goto("/#composer");
  await expect(picture(page)).toContainText("Customer orders");
  await page.click("#btnLang");
  await expect(picture(page)).toContainText("客戶下單");
});
