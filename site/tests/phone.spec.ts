import type { Page } from "playwright/test";
import { devices } from "playwright/test";
import { boxes, expect, fromMenu, open, picture, source, starAsk, starLink, test } from "./helpers";

const asPhone = ({ defaultBrowserType, ...device }) => device;
test.use({ ...asPhone(devices["iPhone 13"]), permissions: [] });

const fitsWidth = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
const tooSmall = (page: Page) => page.evaluate(() => [...document.querySelectorAll("button, a, select, input, summary.btn")]
  .filter((e) => e.checkVisibility() && !e.closest(".footer-links, .footer-styles, .brand-title, label"))
  .filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height < 40; })
  .map((e) => `${e.id || e.className}: ${e.textContent.trim().slice(0, 20)}`));

test("everything is large enough for a finger and nothing runs off the side", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".card").first()).toBeVisible();
  await expect(page.locator(".controls-wrap")).toHaveCSS("position", "static");
  expect(await tooSmall(page)).toEqual([]);
  expect(await fitsWidth(page)).toBe(true);
  await page.locator(".card-invite [data-start-composer]").tap();
  await expect(page.locator("#btnCompPng")).toBeInViewport({ ratio: 1 });
  expect(await tooSmall(page)).toEqual([]);
  expect(await fitsWidth(page)).toBe(true);
  await page.goto("./styles/crt.html");
  expect(await fitsWidth(page)).toBe(true);
});

test("the first screen shows a finished picture and the button to make one, in both languages", async ({ page }) => {
  for (const address of ["./", "./en/"]) {
    await page.goto(address);
    await expect(page.locator("#heroPic")).toBeInViewport({ ratio: 1 });
    await expect(page.locator("#btnHeroDraw")).toBeInViewport({ ratio: 1 });
  }
});

test("the buttons under the picture fit on every phone, in both languages", async ({ page }) => {
  for (const address of ["./#composer", "./en/#composer"]) {
    await open(page, address);
    for (const width of [320, 360, 375, 390]) {
      await page.setViewportSize({ width, height: 700 });
      await expect(picture(page)).toBeVisible();
      expect(await fitsWidth(page), `${address} ${width}`).toBe(true);
      expect(await page.locator("#btnCompPng").evaluate((b) => b.scrollWidth <= b.clientWidth), `${address} ${width}`).toBe(true);
    }
    await page.tap("#moreMenu > summary");
    expect((await page.locator("#moreMenu .menu-list").boundingBox()).x).toBeGreaterThanOrEqual(0);
  }
});

test("Back closes the enlarged picture first, then the style", async ({ page }) => {
  await page.goto("./");
  await page.locator(".stage-link").first().tap();
  const image = await page.locator("#inspectorStageWrap svg").boundingBox();
  expect(image.width).toBeGreaterThanOrEqual(380);
  await page.tap(".stage-tap");
  await expect(page.locator("#zoomBody svg")).toBeVisible();
  await page.goBack();
  await expect(page.locator("#zoomDialog")).toBeHidden();
  await expect(page.locator("#inspectorModal.open")).toBeVisible();
  await page.goBack();
  await expect(page.locator("#inspectorModal.open")).toHaveCount(0);
  await expect(page).toHaveURL("./");
});

test("the words in a diagram are readable, also after turning the phone", async ({ page }) => {
  await page.goto("./#composer");
  await source(page).fill("起床\n刷牙洗臉\n吃早餐\n出門上班");
  await expect(picture(page)).toContainText("出門上班");
  const size = await picture(page).locator("text").first().evaluate((t) => parseFloat(getComputedStyle(t).fontSize) * t.getScreenCTM().a);
  expect(size).toBeGreaterThanOrEqual(11);
  await page.tap("#btnZoom");
  await page.tap("#btnZoomClose");
  await expect(page).toHaveURL(/#composer$/);
  await page.setViewportSize({ width: 750, height: 342 });
  await expect(source(page)).toHaveValue(/刷牙洗臉/);
  await expect(picture(page)).toContainText("出門上班");
});

test("a big diagram does not open on an empty corner", async ({ page }) => {
  await page.goto("./#composer");
  await source(page).fill(["flowchart LR", ...Array.from({ length: 40 }, (_, i) => `n${i >> 1}[服務 ${i >> 1}]-->n${i + 1}[服務 ${i + 1}]`)].join("\n"));
  await expect(boxes(page)).toHaveCount(41);
  await page.tap("#btnZoom");
  await expect.poll(() => page.locator("#zoomBody [data-node]").evaluateAll((all) => all.some((n) => {
    const r = n.getBoundingClientRect();
    return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight;
  }))).toBe(true);
});

test("the star is asked for when a link was shared, not when the share sheet was closed", async ({ page }) => {
  await page.addInitScript(() => {
    window.shareTries = 0;
    navigator.share = async () => {
      window.shareTries = (window.shareTries ?? 0) + 1;
      if (!window.willShare) throw new DOMException("closed", "AbortError");
    };
  });
  await page.goto("./#composer");
  await source(page).fill("報名\n付款");
  await expect(boxes(page)).toHaveCount(2);
  await page.tap("#btnCompShare");
  await expect.poll(() => page.evaluate(() => window.shareTries)).toBe(1);
  await expect(starAsk(page)).toBeHidden();
  await page.evaluate(() => { window.willShare = true; });
  await page.tap("#btnCompShare");
  await expect(starAsk(page)).toContainText("已分享連結");
});

test("the picture goes to the phone's share sheet", async ({ page }) => {
  await page.addInitScript(() => {
    navigator.canShare = () => true;
    navigator.share = async ({ files }) => { window.sharedFile = [files[0].type, files[0].size]; };
  });
  await page.goto("./#composer");
  await expect(page.locator("#btnCompPng")).toHaveText("傳送或儲存圖片");
  await page.tap("#btnCompPng");
  await expect.poll(() => page.evaluate(() => window.sharedFile)).toEqual(["image/png", expect.any(Number)]);
  expect(await page.evaluate(() => window.sharedFile[1])).toBeGreaterThan(5000);
  await expect(starAsk(page)).toContainText("已傳送圖片");
  await expect(starLink(page)).toBeInViewport({ ratio: 1 });
  await expect(page.locator("#btnCompPng")).toBeInViewport({ ratio: 1 });
  expect(await tooSmall(page)).toEqual([]);
  expect(await fitsWidth(page)).toBe(true);
});

test("inside another app, where downloads do nothing, the picture is shown to be held", async ({ visitor }) => {
  const phone = asPhone(devices["Pixel 7"]);
  const page = await visitor({ ...phone, userAgent: `${phone.userAgent} Barcelona 400.0.0` });
  await open(page, "./#composer");
  await page.tap("#btnCompPng");
  await expect(page.locator("#pictureDialog")).toBeVisible();
  await expect(page.locator("#heldPicture")).toHaveAttribute("src", /^data:image\/png;base64,.{5000}/);
  await expect.poll(() => page.locator("#heldPicture").evaluate((img) => img.naturalWidth)).toBeGreaterThan(500);
  expect(await fitsWidth(page)).toBe(true);
  await expect(starAsk(page)).toBeHidden();
  await page.locator("#pictureDialog").getByRole("button", { name: "完成" }).tap();
  await expect(starAsk(page)).toContainText("覺得好用嗎？");
});

test("the header is one row on small phones, with the link to GitHub in it", async ({ visitor }) => {
  for (const locale of ["en-US", "zh-TW"]) {
    const page = await visitor({ ...asPhone(devices["iPhone SE"]), locale });
    for (const view of ["./", "./#composer"]) {
      await open(page, view);
      await expect(page.locator("#headerGithub")).toBeInViewport({ ratio: 1 });
      expect((await page.locator(".site-header").boundingBox()).height, `${locale} ${view}`).toBeLessThan(75);
      expect(await fitsWidth(page)).toBe(true);
    }
  }
});

test("overlaying two styles fits the smallest phone", async ({ visitor }) => {
  const page = await visitor({ ...asPhone(devices["iPhone SE"]), locale: "en-US" });
  await open(page, "./#compare/braun,crt");
  await page.tap("#btnCmpSplit");
  await expect(page.locator("#splitHandle")).toBeVisible();
  expect(await page.locator(".split-bar *").evaluateAll((all) => all.map((e) => e.getBoundingClientRect())
    .filter((r) => r.width && (r.left < 0 || r.right > innerWidth)).length)).toBe(0);
});

test("a phone set to dark gets the dark page", async ({ visitor }) => {
  const page = await visitor({ colorScheme: "dark" });
  await page.goto("./#style/braun");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.tap("#btnCloseInspector");
  await expect(page.locator("#btnModeGallery")).toBeHidden();
});

test("the reminder after saving covers neither the header nor the buttons below", async ({ visitor }) => {
  for (const viewport of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 1000, height: 700 }]) {
    const page = await visitor({ viewport });
    await page.goto("./#composer/mine/braun");
    await page.click('#mainColor [data-main="#5b3fa8"]');
    await fromMenu(page, "#btnCompSave");
    const reminder = page.locator(".toast-offer.show");
    await expect(reminder).toBeVisible();
    if (viewport.width < 960) expect(await tooSmall(page)).toEqual([]);
    await page.click("#btnCompCopyImage", { trial: true });
    await page.click("#btnModeGallery");
    await expect(page.locator(".card").first()).toBeVisible();
    await expect(reminder).toBeVisible();
    await reminder.getByRole("button", { name: "投稿給大家" }).click();
    await expect(page.locator("#submitDialog")).toBeVisible();
  }
});

test("the box popup does not make the phone zoom in", async ({ page }) => {
  await page.goto("./#composer");
  await source(page).fill("報名\n付款");
  await expect(boxes(page)).toHaveCount(2);
  await boxes(page).first().tap();
  await expect(page.locator("#boxEdit")).toBeVisible();
  const sizes = await page.locator("#boxEdit").evaluate((popup) => [...popup.querySelectorAll("input:not([type=color]), select")]
    .filter((e) => e.checkVisibility()).map((e) => parseFloat(getComputedStyle(e).fontSize)));
  expect(sizes.length).toBeGreaterThan(0);
  expect(Math.min(...sizes)).toBeGreaterThanOrEqual(16);
});

test("a box popup stays on the screen above the buttons and moves with its box when the phone turns, and a zone leads to its look", async ({ page }) => {
  await page.goto("./#composer");
  await source(page).fill("客戶下單 -> 確認付款\n確認付款 -> 檢查庫存\nsubgraph 倉庫\n  檢查庫存 -> 包裝\n  包裝 -> 出貨\nend\n出貨 -> 通知");
  await expect(boxes(page)).toHaveCount(6);
  await page.locator('#composerStage [data-node="通知"]').tap();
  await expect(page.locator("#boxEdit")).toBeVisible();
  const [popup, bar] = await Promise.all(["#boxEdit", ".preview-actions"].map((one) => page.locator(one).boundingBox()));
  const height = page.viewportSize()!.height;
  expect(popup.y).toBeGreaterThanOrEqual(0);
  expect(popup.y + popup.height).toBeLessThanOrEqual(bar.y + bar.height >= height - 1 ? bar.y : height);
  await page.locator("#boxEdit .btn-accent").tap();

  const zone = page.locator("#composerStage [data-zone]");
  await expect(zone).toHaveCount(1);
  await zone.tap({ position: { x: 12, y: 12 } });
  await expect(page.locator("#boxEdit")).toBeHidden();
  await expect(page.locator('[data-look-scope="glass"]')).toHaveValue("倉庫");
  await expect(page.locator('[data-look-scope="glass"]')).toBeInViewport();

  const box = page.locator('#composerStage [data-node="包裝"]');
  await page.setViewportSize({ width: 844, height: 390 });
  await box.tap();
  await expect(page.locator("#boxEdit")).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  const nextToBox = () => page.evaluate(() => {
    const [a, b] = ['#composerStage [data-node="包裝"]', "#boxEdit"].map((one) => document.querySelector(one).getBoundingClientRect());
    const gap = Math.max(b.top - a.bottom, a.top - b.bottom);
    return gap >= 0 && gap <= 20 && b.left < a.right && a.left < b.right;
  });
  await expect.poll(nextToBox).toBe(true);
});

test("the ring round a chosen box colour stays clear of its heading", async ({ page }) => {
  await page.goto("./#composer/mine/matcha");
  await page.locator("#advanced > summary").tap();
  await page.locator('[data-toggle-layer="nodes"]').tap();
  const group = page.locator("#layer-nodes .face-group").first();
  await group.locator(".c-swatch").first().tap();
  const ring = await group.locator(".c-swatch.selected").boundingBox();
  const heading = await group.locator(".ctrl-label").nth(1).boundingBox();
  expect(heading.y + heading.height).toBeLessThanOrEqual(ring.y - 4);
});
