import { copiedBy, expect, fromMenu, picture, styleInUse, test } from "./helpers.js";

test.use({ locale: "en-US" });

// Everything visible or read out that is still Chinese, except where Chinese belongs.
const chineseLeft = (page) => page.evaluate(() => {
  const chinese = /[\u4e00-\u9fff]/;
  const found = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const { data, parentElement: el } = walker.currentNode;
    if (chinese.test(data) && !el.closest("script, style, .footer-styles, #btnLang") && el.getClientRects().length) found.add(data.trim());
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
  await expect(page.locator("h1")).toHaveText("幾行字，變成好看的流程圖"); // the address says Chinese; search engines rely on it
  await page.locator("#btnLang", { hasText: "View in English" }).click();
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

test("a style has an English page of its own, which leads to the English site and to the Chinese page", async ({ page, request, baseURL }) => {
  const html = await (await request.get("/en/styles/blueprint.html")).text();
  expect(html).toContain('<html lang="en">');
  expect(html).toContain('hreflang="zh-Hant" href="https://seafoamhare.github.io/diagram-style-gallery/styles/blueprint.html"');
  expect(html.replace(">中文</a>", "")).not.toMatch(/[\u4e00-\u9fff]/);
  await page.goto("/en/#style/blueprint");
  expect(await copiedBy(page, () => page.click("#btnInspShare"))).toBe(`${baseURL}en/styles/blueprint.html`);
  await page.goto("/en/styles/blueprint.html");
  await expect(page.locator("figure img").first()).toHaveJSProperty("naturalWidth", 960);
  await page.click('nav a[lang="zh-Hant"]');
  await expect(page.locator("h1")).toContainText("工程藍圖");
  await page.click('nav a[lang="en"]');
  await page.click(".cta");
  await expect(page).toHaveURL(`${baseURL}en/#composer`);
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "blueprint");
  await expect(page.locator("#btnCompPng")).toHaveText("Download PNG");
});

test("how to submit a style is explained in the language of the page", async ({ page }) => {
  const files = () => page.locator('a[href*="/CONTRIBUTING"]').evaluateAll((links) => links.map((a) => a.href.split("/").pop()));
  await page.goto("/");
  await expect.poll(files).toEqual(["CONTRIBUTING.zh-TW.md", "CONTRIBUTING.zh-TW.md"]);
  await page.goto("/en/");
  await expect.poll(files).toEqual(["CONTRIBUTING.md", "CONTRIBUTING.md"]);
  await page.goto("/#composer");
  await expect.poll(files).toContain("CONTRIBUTING.md");
  await expect.poll(files).not.toContain("CONTRIBUTING.zh-TW.md");
});
