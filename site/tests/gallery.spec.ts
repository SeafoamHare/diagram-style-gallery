import type { Page } from "playwright/test";
import { copiedBy, downloadedBy, expect, open, styleInUse, test } from "./helpers";

const cards = (page: Page) => page.locator(".card:not(.card-invite)");
const detail = (page: Page) => page.locator("#inspectorModal.open");
async function showAllCards(page: Page) {
  const more = page.locator("#btnMoreCards");
  await expect(more).toBeVisible();
  while (await more.isVisible()) await more.click();
}

test("the address follows the open style, and Back and Forward work", async ({ page }) => {
  await page.goto("./");
  const link = page.locator(".stage-link").nth(2);
  const id = await link.getAttribute("data-open-id");
  await link.click();
  await expect(page).toHaveURL(new RegExp(`#style/${id}`));
  await expect(page.locator("#galleryView")).toHaveJSProperty("inert", true);
  await expect(page.locator("#inspectorModal :focus")).toHaveCount(1);

  await page.keyboard.press("ArrowRight");
  await expect(page).not.toHaveURL(new RegExp(`#style/${id}(/|$)`));
  await page.goBack();
  await expect(page).toHaveURL("./");
  await expect(detail(page)).toHaveCount(0);
  await page.goForward();
  await expect(detail(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(detail(page)).toHaveCount(0);
  await expect(page.locator("#galleryView")).toHaveJSProperty("inert", false);
});

test("the tabs count the styles to draw in, and demonstration pages say what they are", async ({ page }) => {
  for (const [address, all, demo] of [["./", "全部風格54", "示範頁"], ["./en/", "All styles54", "Demo"]]) {
    await page.goto(address);
    await expect(page.locator('[data-cat="all"]')).toHaveText(all);
    await showAllCards(page);
    await expect(page.locator(".card .pill-note", { hasText: demo })).toHaveCount(2);
    await page.click('[data-cat="interactive"]');
    await expect(page.locator('[data-cat="interactive"] .n')).toHaveText("3");
    await expect(page.locator("#resultMeta")).toContainText("3");
    await expect(page.locator("#resultMeta")).toContainText("54");
  }
});

test("the gallery shows twelve cards at a time, and a new search starts again from twelve", async ({ page }) => {
  for (const [address, first, next] of [["./", "顯示更多（還有 44 件）", "顯示更多（還有 32 件）"], ["./en/", "Show more (44 left)", "Show more (32 left)"]]) {
    await page.goto(address);
    const more = page.locator("#btnMoreCards");
    await expect(cards(page)).toHaveCount(12);
    await expect(page.locator(".card-invite")).toHaveCount(1);
    await expect(more).toHaveText(first);
    await more.click();
    await expect(cards(page)).toHaveCount(24);
    await expect(more).toHaveText(next);
    await expect(cards(page).nth(12).locator(":focus")).toHaveCount(1);
    await showAllCards(page);
    await expect(cards(page)).toHaveCount(56);
    await page.fill("#searchInput", "dark");
    await expect(cards(page)).toHaveCount(12);
    await expect(more).toBeVisible();
  }
});

test("search, filters and the sample diagram", async ({ page }) => {
  await page.goto("./");
  await page.fill("#searchInput", "no such style");
  await expect(page.locator(".empty-state")).toBeVisible();
  await page.click("#btnResetFilters");
  await expect(cards(page)).toHaveCount(12);
  await expect(page.locator("#btnMoreCards")).toBeVisible();
  await page.fill("#searchInput", "oscilloscope");
  await expect(cards(page)).toHaveCount(1);
  await page.fill("#searchInput", "");

  for (const [word, id] of [["可愛", "sketchy"], ["商務", "blueprint"], ["japanese", "ukiyoe"], ["neon", "synthwave"], ["粉紅", "memphis"], ["台灣", "homework-grid"], ["70s", "seventies"], ["報告", "default"], ["城市", "london"], ["捷運", "tokyo"], ["french", "paris"]]) {
    await page.fill("#searchInput", word);
    await expect(page.locator(`[data-use="${id}"]`)).toBeVisible();
  }
  await page.fill("#searchInput", "");
  await page.selectOption("#useSelect", "print");
  await expect(page.locator('[data-use="mono-print"]')).toBeVisible();
  await expect(page.locator('[data-use="crt"]')).toHaveCount(0);
  await page.selectOption("#useSelect", "all");

  await page.selectOption("#modeSelect", "dark");
  await expect(page.locator("#resultMeta")).toContainText("54");
  expect(await cards(page).count()).toBeGreaterThan(3);
  await page.selectOption("#modeSelect", "all");
  await page.selectOption("#diagramSelect", "sequence");
  await expect(page.locator(".card img").first()).toHaveAttribute("src", /sequence/);
});

test("the favourites button appears with the first favourite", async ({ page }) => {
  await page.goto("./");
  await expect(cards(page)).toHaveCount(12);
  await expect(page.locator("#btnFavOnly")).toBeHidden();
  await page.hover(".card");
  await page.click(".card [data-fav]");
  await expect(page.locator("#btnFavOnly")).toBeVisible();
});

for (const value of ["5", "{}", "null", "not json"]) {
  test(`damaged stored favourites do no harm: ${value}`, async ({ page }) => {
    await page.addInitScript((v) => localStorage.setItem("dsg_favorites_v1", v), value);
    await page.goto("./");
    await expect(cards(page)).toHaveCount(12);
  });
}

test("a style's page shares, copies, downloads and leads to drawing", async ({ page, context, baseURL }) => {
  await page.goto("./#style/braun/flowchart");
  await expect(page.locator("#inspectorTitle")).toHaveText("Braun 德國功能主義");
  expect(await copiedBy(page, () => page.click("#btnInspShare"))).toBe(`${baseURL}styles/braun.html`);

  const brief = await copiedBy(page, () => page.click("#btnSideCopyPrompt"));
  expect(brief).toContain("profiles/braun.md");
  expect(brief).toContain("--style braun");
  expect(brief).toContain("#draw/braun/");
  expect(brief).toContain("我的圖");
  await page.click("#sideMore summary");
  const spec = await copiedBy(page, () => page.click("#btnSideSpec"));
  expect(spec).toMatch(/^# Braun/);
  expect(spec).toContain("```svg");

  for (const [button, name] of [["#btnSideSvg", "braun-flowchart.svg"], ["#btnSidePng", "braun-flowchart.png"]]) {
    const file = await downloadedBy(page, () => page.click(button));
    expect(file.name).toBe(name);
    expect(file.bytes.length).toBeGreaterThan(5000);
  }
  const [raw] = await Promise.all([context.waitForEvent("page"), page.click("#btnSideRaw")]);
  await expect(raw).toHaveURL(/braun/);
  await raw.close();

  await page.click("#btnSideMine");
  await expect(page).toHaveURL(/#composer$/);
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "braun");
  await page.goBack();
  await expect(page).toHaveURL(/#style\/braun/);
  await expect(detail(page)).toBeVisible();
});

for (const [id, height] of [["deco-gold", 600], ["tokyo", 728]] as const) test(`a heading drawn as its own picture is not taken for the diagram: ${id}`, async ({ page }) => {
  await page.goto(`./#style/${id}/flowchart`);
  expect(await copiedBy(page, () => page.click("#btnSideCopyPrompt"))).toContain(`960×${height} 畫布`);
  await page.click("#sideMore summary");
  const spec = await copiedBy(page, () => page.click("#btnSideSpec"));
  expect(spec).toContain(`viewBox="0 0 960 ${height}"`);
  expect(spec.includes("## 天際線")).toBe(id === "tokyo");
  expect(spec).toContain("## 可直接貼用的 SVG 定義");
  expect(spec).not.toContain("頁面標題: —");
  expect((await downloadedBy(page, () => page.click("#btnSideSvg"))).text).toContain(`viewBox="0 0 960 ${height}"`);
});

test("the two halves of the site lead back to each other", async ({ page }) => {
  await page.goto("./#composer");
  await page.click("#btnModeGallery");
  await expect(page.locator("#btnModeComposer")).toBeFocused();
  await expect(cards(page)).toHaveCount(12);
  await page.goBack();
  await expect(page.locator("#composerView")).toHaveClass(/active/);
});

test("two styles can be compared, overlaid and shared", async ({ page, baseURL }) => {
  await page.goto("./#compare/braun,crt/sequence");
  await page.click("#btnCmpSplit");
  await page.focus("#splitHandle");
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#splitHandle")).toHaveAttribute("aria-valuenow", "46");
  expect(await copiedBy(page, () => page.click("#btnCmpShare"))).toBe(`${baseURL}#compare/braun,crt/sequence`);
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL("./");

  await open(page, "./#compare/braun,crt");
  await page.locator("#compareBody [data-use]").nth(1).click();
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "crt");
});

test("two tabs keep each other's favourites", async ({ page, context }) => {
  const keep = async (tab: typeof page, id: string) => {
    await tab.hover(`.card:has([data-fav="${id}"])`);
    await tab.click(`[data-fav="${id}"]`);
  };
  await page.goto("./");
  await showAllCards(page);
  const other = await context.newPage();
  await other.goto("./#style/mondrian");
  await expect(other.locator("#btnSideFav")).toHaveText("☆ 收藏");
  await keep(page, "memphis");
  await keep(page, "mondrian");
  await expect(other.locator("#btnSideFav")).toHaveText("★ 已收藏");
  await other.click("#btnCloseInspector");
  await keep(other, "porcelain");
  await expect(page.locator('[data-fav="porcelain"]')).toHaveAttribute("aria-pressed", "true");
  expect(JSON.parse(await page.evaluate(() => localStorage.getItem("dsg_favorites_v1") ?? "")).sort()).toEqual(["memphis", "mondrian", "porcelain"]);
});
