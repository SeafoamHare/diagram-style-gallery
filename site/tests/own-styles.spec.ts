import type { Page } from "playwright/test";
import { buildWithSubmission } from "../../tests/built-copy.js";
import { recipeOf } from "../../tests/content.js";
import { copiedBy, expect, fromMenu, open, picture, source, stored, styleInUse, test } from "./helpers";

const OWN = "dsg_own_diagrams_v1";
const own = (page: Page) => page.locator(".card .pill-custom");
const toast = (page: Page) => page.locator("#toast");
const dialog = (page: Page) => page.locator("#submitDialog");

test("a saved diagram keeps its text and its style, is shown on its own card, renamed, opened and deleted", async ({ page }) => {
  await page.goto("./#composer/mine/braun");
  await source(page).fill("請款：\n填單 -> 主管簽核");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSave");
  await expect(toast(page)).toContainText("已存好，但隨時可能會消失");
  await expect(toast(page).locator(".btn")).toHaveText(["分享給自己", "投稿給大家"]);
  await expect(page.locator("#btnCompSave")).toHaveText("更新這張圖");
  await expect(page.locator('#stylePicker [data-pick^="custom-"]')).toHaveCount(0);
  await page.click('#mainColor [data-main="#b3261e"]');
  await fromMenu(page, "#btnCompSaveNew");
  await expect(toast(page)).toContainText("已存好，但隨時可能會消失");

  await page.click("#btnModeGallery");
  await expect(own(page)).toHaveCount(2);
  await expect(page.locator('[data-cat="all"]')).toHaveText("全部風格54");
  await expect(page.locator(".card:not(.brass-mat) .screw")).toHaveCount(0);
  await page.click('[data-cat="custom-user"]');
  await expect(page.locator('[data-cat="custom-user"] .n')).toHaveText("2");
  await expect(page.locator("#resultMeta")).toHaveText("存下的圖：2 張");
  await page.click("#btnLang");
  await expect(page.locator("#resultMeta")).toHaveText("Saved diagrams: 2");
  await page.click("#btnLang");
  const first = page.locator(".card").first();
  await expect(first.locator(".card-title")).toHaveText("請款 2");
  await expect(first).toContainText("只在這台裝置");
  await expect(first).toHaveClass(/brass-mat/);
  await expect(first.locator(".screw")).toHaveCount(4);
  await expect(first.locator(".stage-link svg")).toContainText("主管簽核");
  await expect(first.locator("[data-fav], [data-cmp], .card-spec, [data-use]")).toHaveCount(0);
  page.on("dialog", (d) => d.accept("公司請款"));
  await first.locator("[data-rename-custom]").click();
  await expect(first.locator(".card-title")).toHaveText("公司請款");
  await first.locator(".card-use").click();
  await expect(source(page)).toHaveValue("請款：\n填單 -> 主管簽核");
  await expect(page.locator('#mainColor [aria-pressed="true"]')).toHaveAttribute("data-main", "#b3261e");
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "braun");
  await expect(page.locator("#btnCompSave")).toHaveText("更新這張圖");

  await page.click("#btnModeGallery");
  await page.locator("[data-del-custom]").first().click();
  await expect(own(page)).toHaveCount(1);
  await expect(page.locator(".card-title").first()).toHaveText("請款");
});

test("the menu works by keyboard and gives the focus back", async ({ page }) => {
  await page.goto("./#composer");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await page.focus("#moreMenu > summary");
  await page.keyboard.press("Enter");
  for (let i = 0; i < 5; i++) await page.keyboard.press("Tab");
  await expect(page.locator("#btnCompSave")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(toast(page)).toContainText("隨時可能會消失");
  await expect(page.locator("#moreMenu > summary")).toBeFocused();
  await toast(page).getByRole("button", { name: "投稿給大家" }).focus();
  await page.keyboard.press("Enter");
  await expect(dialog(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#moreMenu > summary")).toBeFocused();
});

test("a diagram saved right after typing keeps what was typed", async ({ page }) => {
  await page.goto("./#composer");
  await page.evaluate(() => {
    const box = document.querySelector("#mineSource");
    box.value = "我 -> 馬上存";
    box.dispatchEvent(new Event("input", { bubbles: true }));
    document.querySelector("#btnCompSave").click();
  });
  const [saved] = JSON.parse(await stored(page, OWN));
  expect(saved).toMatchObject({ name: "我", drawing: { source: "我 -> 馬上存" } });
});

test("the link shared with oneself brings a lost diagram back", async ({ page, visitor }) => {
  await page.goto("./#composer/mine/braun");
  await source(page).fill("我 -> 存起來");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSave");
  const [saved] = JSON.parse(await stored(page, OWN));
  const link = await copiedBy(page, () => toast(page).getByRole("button", { name: "分享給自己" }).click());
  await expect(toast(page)).toContainText("已複製連結");

  const other = await visitor();
  await other.goto(link);
  await expect(toast(other)).toContainText("已開啟連結裡的圖");
  await expect(source(other)).toHaveValue("我 -> 存起來");
  await fromMenu(other, "#btnCompSave");
  await expect(toast(other)).toContainText("隨時可能會消失");
  const [restored] = JSON.parse(await stored(other, OWN));
  expect(restored).toMatchObject({ name: saved.name, look: { recipe: saved.look.recipe }, drawing: { source: saved.drawing.source } });
});

test("the reminder submits the style of the saved diagram, and the link kept there brings that style back", async ({ page, visitor }) => {
  await page.goto("./#composer/mine/braun");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSave");
  const [saved] = JSON.parse(await stored(page, OWN));
  await page.click('[data-pick="mondrian"]');
  page.once("dialog", (d) => d.accept());
  await toast(page).getByRole("button", { name: "投稿給大家" }).click();
  await expect(dialog(page)).toBeVisible();
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "braun");
  await expect(page.locator("#submitName")).toHaveValue("");
  const link = await copiedBy(page, () => page.click("#btnSubmitLink"));

  const other = await visitor();
  await other.goto(`./${new URL(link).hash}`);
  await expect(toast(other)).toContainText("已開啟連結裡的圖");
  await fromMenu(other, "#btnCompSave");
  await expect(toast(other)).toContainText("隨時可能會消失");
  const [restored] = JSON.parse(await stored(other, OWN));
  expect(restored.look.recipe).toEqual({ ...saved.look.recipe, eyebrowTag: saved.look.name.toUpperCase() });
});

test("an update brings the reminder back only when the diagram has changed", async ({ page }) => {
  await page.goto("./#composer/mine/braun");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSave");
  await toast(page).getByRole("button", { name: "關閉" }).click();
  await expect(toast(page)).not.toHaveClass(/show/);
  await fromMenu(page, "#btnCompSave");
  await expect(toast(page)).toContainText("已更新「");
  await expect(toast(page).getByRole("button")).toHaveCount(0);

  await page.click('#mainColor [data-main="#b3261e"]');
  await fromMenu(page, "#btnCompSave");
  await expect(toast(page)).toContainText("已更新，但");
  await expect(toast(page).locator(".btn")).toHaveText(["分享給自己", "投稿給大家"]);
});

test("a diagram that cannot be saved can still be kept as a link", async ({ page }) => {
  await page.addInitScript(() => {
    const setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === "dsg_own_diagrams_v1") throw new DOMException("full", "QuotaExceededError");
      setItem.call(this, key, value);
    };
  });
  await page.goto("./#composer/mine/braun");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSave");
  await expect(toast(page)).toContainText("沒有存成功，先按「分享連結」留一份");
  await expect(page.locator("#btnCompSave")).toHaveText("存成我的圖");
  expect(await copiedBy(page, () => page.click("#btnCompShare"))).toContain("#r/");
});

test("a gallery style that was saved unchanged is not submitted again", async ({ page }) => {
  await page.goto("./#composer/mine/braun");
  await fromMenu(page, "#btnCompSave");
  await toast(page).getByRole("button", { name: "投稿給大家" }).click();
  await expect(toast(page)).toContainText("和圖鑑裡的一樣");
  await expect(dialog(page)).toBeHidden();
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSubmit");
  await expect(dialog(page)).toBeVisible();
});

test("only a changed style with a name can be submitted", async ({ page }) => {
  await page.goto("./#composer/mine/braun");
  await fromMenu(page, "#btnCompSubmit");
  await expect(toast(page)).toContainText("和圖鑑裡的一樣");
  await expect(dialog(page)).toBeHidden();

  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSubmit");
  await expect(dialog(page)).toBeVisible();
  await page.focus("#submitName");
  await page.keyboard.press("Enter");
  await expect(page.locator("#submitError")).toHaveText("請先取個名字");
  await page.fill("#submitName", "測試");
  await page.keyboard.press("Enter");
  await expect(page.locator("#submitError")).toContainText("靈感來源");
  await expect(page.locator("#submitInspiration")).toBeFocused();
  const link = await copiedBy(page, () => page.click("#btnSubmitLink"));
  expect(link).toContain("#r/");
  await page.click("#btnSubmitCancel");
  await expect(page.locator("#moreMenu > summary")).toBeFocused();

  await fromMenu(page, "#btnCompSubmit");
  await page.fill("#submitInspiration", "外婆家的紫色窗簾");
  await page.evaluate(() => { window.open = (url) => { window.opened = url; return null; }; });
  await page.click("#submitForm [value=send]");
  await expect.poll(() => page.evaluate(() => window.opened)).toBeTruthy();
  const url = new URL(await page.evaluate(() => window.opened));
  expect(url.pathname).toMatch(/\/issues\/new$/);
  expect(url.searchParams.get("template")).toBe("submit-style.yml");
  expect(url.searchParams.get("inspiration")).toBe("外婆家的紫色窗簾");
  expect(JSON.parse(String(url.searchParams.get("recipe"))).recipe.eyebrowTag).toBe("測試");
  page.once("dialog", (d) => d.accept());
  await page.goto(`./${new URL(String(url.searchParams.get("preview"))).hash}`);
  await expect(picture(page)).toContainText("包裝出貨");
  expect(JSON.parse(String(url.searchParams.get("recipe")))).toMatchObject({ name: "測試", recipe: { accentColor: expect.any(String) } });
});

test("a template asks before it covers up the visitor's own diagram", async ({ page }) => {
  await open(page, "./#composer");
  await source(page).fill("一 -> 二");
  await page.selectOption("#mineSample", "order-system");
  await expect(source(page)).toHaveValue("一 -> 二");
  await expect(page.locator("#mineSample")).toHaveValue("");
  page.once("dialog", (d) => d.accept());
  await page.selectOption("#mineSample", "order-system");
  await expect(source(page)).toHaveValue(/PostgreSQL/);
  await expect(page).toHaveURL(/#template\/order-system$/);
});

test("an accepted style is shown with its maker, its own words and its own page", async ({ page, baseURL }) => {
  test.setTimeout(60000);
  const recipe = { ...recipeOf("matcha"), wallColor: "#fff7f0", accentColor: "#c2185b" };
  const { at, remove } = buildWithSubmission("night-market", { name: "夜市招牌", inspiration: "夜市招牌的黃底紅字", author: "octocat", recipe });
  try {
    await page.route(`${baseURL}**`, (route) => {
      const path = new URL(route.request().url()).pathname.slice(new URL(String(baseURL)).pathname.length);
      return route.fulfill({ path: at(path || "index.html") });
    });
    await page.goto("./");
    await page.click('[data-cat="community"]');
    const card = page.locator(".card", { hasText: "夜市招牌" });
    await expect(card).toContainText("@octocat");
    await expect(card.locator(".card-summary")).toHaveText("夜市招牌的黃底紅字");
    await expect(card.locator("svg")).toContainText("包裝出貨");
    await card.locator(".stage-link").click();
    expect(await copiedBy(page, () => page.click("#btnInspShare"))).toBe(`${baseURL}styles/night-market.html`);
    await page.goto("./#composer/mine/night-market");
    await expect(styleInUse(page)).toHaveAttribute("data-pick", "night-market");
    await page.goto("./styles/night-market.html");
    await page.getByRole("link", { name: "投稿你的風格 Submit yours" }).click();
    const guide = page.locator("#submitGuide");
    await expect(guide).toContainText("怎麼投稿");
    await expect(page).toHaveURL(String(baseURL));
    await page.reload();
    await expect(page.locator(".card").first()).toBeVisible();
    await expect(guide).toBeHidden();
    await page.goBack();
    await expect(page).toHaveURL(/styles\/night-market\.html$/);
  } finally {
    remove();
  }
});

test("the style of a diagram that was deleted while it was open can still be submitted", async ({ page }) => {
  await page.goto("./#composer/mine/braun");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSave");
  await expect(toast(page)).toContainText("隨時可能會消失");
  await page.click("#btnModeGallery");
  page.on("dialog", (d) => d.accept());
  await page.locator(".card").first().hover();
  await page.locator("[data-del-custom]").first().click();
  await expect(own(page)).toHaveCount(0);
  await page.goBack();
  await fromMenu(page, "#btnCompSubmit");
  await expect(dialog(page)).toBeVisible();
});
