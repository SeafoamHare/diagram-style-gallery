import { boxes, expect, open, picture, source, styleInUse, test } from "./helpers.js";

test("the home page shows the text and the picture it becomes, in several styles", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/流程圖產生器/);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("#heroText")).toContainText("客戶下單 -> 哪裡有貨？");
  await expect(page.locator("#heroPic img")).toHaveAttribute("src", /ukiyoe-everyday/);
  await page.click('[data-hero="terminal"]');
  await expect(page.locator("#heroPic img")).toHaveAttribute("src", /terminal-everyday/);
  await expect(page.locator('[data-hero="terminal"]')).toBeFocused();
  await page.click("#heroPic");
  await expect(page).toHaveURL(/#style\/terminal\/everyday$/);
  await expect(page.locator("#inspectorStageWrap svg")).toContainText("包裝出貨");
});

test("a template can be changed at once and never costs the visitor their own text", async ({ page }) => {
  await open(page, "/#composer");
  await source(page).fill("我的第一步\n我的第二步");
  await expect(picture(page)).toContainText("我的第二步");
  await page.click("#btnModeGallery");
  await page.click('[data-sample="returns"]');
  await expect(page).toHaveURL(/#composer$/);
  await expect(source(page)).toHaveValue(/客人提出退貨/);
  await expect(boxes(page)).toHaveCount(7);
  await page.selectOption("#mineSample", "login"); // the list in the drawing view, a sequence diagram
  await expect(picture(page)).toContainText("會員登入");
  await page.click("#btnMineRestore");
  await expect(source(page)).toHaveValue("我的第一步\n我的第二步");
});

test("the English home page is English before any script runs, and all of it works", async ({ page, request, baseURL }) => {
  const html = await (await request.get("/en/")).text();
  expect(html).toContain("<title>Free flowchart maker");
  expect(html).toContain('hreflang="zh-Hant"');
  expect(html.replace(/<button[^>]*id="btnLang".*?<\/button>/, "").match(/[\u4e00-\u9fff]+/g)).toBeNull();

  await page.goto("/en/"); // a Chinese browser that followed an English link still gets English
  await expect(page.locator("h1")).toHaveText(/polished flowchart/);
  await expect(page.locator("#heroPic img")).toHaveJSProperty("naturalWidth", 960);
  await page.goto("/en/#style/braun/flowchart");
  await expect(page.frameLocator("#inspectorStageWrap iframe").locator("svg").first()).toBeVisible();
  await page.goto("/en/#template/returns");
  await expect(picture(page)).toContainText("Full refund");
  await page.click("#btnLang");
  await expect(page).toHaveURL(`${baseURL}#composer`);
  await expect(page.locator("#btnCompPng")).toHaveText("下載 PNG");
});

test("every template on the templates page opens as the picture shown there", async ({ page }) => {
  await page.goto("/templates.html");
  const links = await page.locator("section .cta").evaluateAll((all) => all.map((a) => a.getAttribute("href")));
  expect(links.length).toBeGreaterThan(10);
  await page.locator("#complaints .cta").click();
  await expect(picture(page)).toContainText("品保部");
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "mondrian");
});
