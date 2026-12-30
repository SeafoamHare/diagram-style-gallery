import type { Page } from "playwright/test";
import { buildWithSubmission } from "../../tests/built-copy.js";
import { recipeOf } from "../../tests/content.js";
import { copiedBy, expect, fromMenu, olderInList, open, picture, source, stored, styleInUse, test } from "./helpers";

const own = (page: Page) => page.locator(".card .pill-custom");
const toast = (page: Page) => page.locator("#toast");
const dialog = (page: Page) => page.locator("#submitDialog");

test("own styles are saved, renamed and deleted", async ({ page }) => {
  await page.goto("./#composer/mine/braun");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSave");
  await expect(toast(page)).toContainText("隨時可能會消失");
  await page.click('#mainColor [data-main="#b3261e"]');
  await expect(page.locator("#btnCompSave")).toHaveText("更新這套風格");
  await fromMenu(page, "#btnCompSaveNew");
  await expect(page.locator("#stylePicker .pick.active")).toContainText("2");
  await expect(toast(page)).toContainText("已存好，但隨時可能會消失");
  await expect(toast(page).locator(".btn")).toHaveText(["分享給自己", "投稿給大家"]);

  await page.click("#btnModeGallery");
  await expect(own(page)).toHaveCount(2);
  await expect(page.locator(".card").first()).toContainText("只在這台裝置");
  page.on("dialog", (d) => d.accept("公司風格"));
  await page.locator("[data-rename-custom]").first().click();
  await expect(page.locator(".card").first()).toContainText("公司風格");
  await page.click(".card-invite [data-start-composer]");
  await expect(page.locator("#stylePicker .pick").first()).toContainText("公司風格");
  await expect(styleInUse(page)).toContainText("公司風格");

  await page.click("#btnModeGallery");
  await page.locator(".card").first().hover();
  await page.locator(".card [data-fav]").first().click();
  await expect(page.locator("#btnFavOnly")).toBeVisible();
  await page.locator("[data-del-custom]").first().click();
  await expect(own(page)).toHaveCount(1);
  await expect(page.locator("#btnFavOnly")).toBeHidden();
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

test("the link shared with oneself brings a lost style back", async ({ page, visitor }) => {
  await page.goto("./#composer/mine/braun");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSave");
  const [saved] = JSON.parse(await stored(page, "dsg_custom_styles_v1"));
  const link = await copiedBy(page, () => toast(page).getByRole("button", { name: "分享給自己" }).click());
  await expect(toast(page)).toContainText("已複製連結");

  const other = await visitor();
  await other.goto(link);
  await expect(toast(other)).toContainText("已套用連結裡的風格");
  await fromMenu(other, "#btnCompSave");
  await expect(toast(other)).toContainText("隨時可能會消失");
  const [restored] = JSON.parse(await stored(other, "dsg_custom_styles_v1"));
  expect(restored).toMatchObject({ name: saved.name, recipe: saved.recipe });
});

test("the reminder leads to the submission, and the link kept there brings a lost style back", async ({ page, visitor }) => {
  await page.goto("./#composer/mine/braun");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSave");
  const [saved] = JSON.parse(await stored(page, "dsg_custom_styles_v1"));
  await page.click('[data-pick="mondrian"]');
  await toast(page).getByRole("button", { name: "投稿給大家" }).click();
  await expect(dialog(page)).toBeVisible();
  await expect(page.locator("#submitName")).toHaveValue(saved.name);
  const link = await copiedBy(page, () => page.click("#btnSubmitLink"));

  const other = await visitor();
  await other.goto(`./${new URL(link).hash}`);
  await expect(toast(other)).toContainText("已開啟連結裡的圖");
  await fromMenu(other, "#btnCompSave");
  await expect(toast(other)).toContainText("隨時可能會消失");
  const [restored] = JSON.parse(await stored(other, "dsg_custom_styles_v1"));
  expect(restored).toMatchObject({ name: saved.name, recipe: { ...saved.recipe, eyebrowTag: saved.name.toUpperCase() } });
});

test("an update brings the reminder back only when the style has changed", async ({ page }) => {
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

test("a style that cannot be saved can still be kept as a link", async ({ page }) => {
  await page.addInitScript(() => {
    const setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === "dsg_custom_styles_v1") throw new DOMException("full", "QuotaExceededError");
      setItem.call(this, key, value);
    };
  });
  await page.goto("./#composer/mine/braun");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSave");
  await expect(toast(page)).toContainText("沒有存成功，先按「分享連結」留一份");
  await expect(page.locator("#btnCompSave")).toHaveText("存成我的風格");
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
  await page.goto(`./${new URL(String(url.searchParams.get("preview"))).hash}`);
  await expect(picture(page)).toContainText("包裝出貨");
  expect(JSON.parse(String(url.searchParams.get("recipe")))).toMatchObject({ name: "測試", recipe: { accentColor: expect.any(String) } });
});

test("a template does not cover up the visitor's own diagram", async ({ page }) => {
  await open(page, "./#composer");
  await source(page).fill("一 -> 二");
  await page.selectOption("#mineSample", "order-system");
  await expect(source(page)).toHaveValue(/PostgreSQL/);
  await expect(page).toHaveURL(/#template\/order-system$/);
  await page.click('[data-pick="mondrian"]');
  await page.reload();
  await expect(source(page)).toHaveValue(/PostgreSQL/);
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "mondrian");
  await open(page, "./#composer");
  await expect(source(page)).toHaveValue("一 -> 二");
  await expect(olderInList(page)).toHaveCount(0);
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

test("a style that was deleted while it was open can still be submitted", async ({ page }) => {
  await page.goto("./#composer/mine/braun");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSave");
  await expect(toast(page)).toContainText("隨時可能會消失");
  await page.click("#btnModeGallery");
  page.on("dialog", (d) => d.accept());
  await page.locator(".card").first().hover();
  await page.locator("[data-del-custom]").first().click();
  await expect(own(page)).toHaveCount(0);
  await page.click(".card-invite [data-start-composer]");
  await fromMenu(page, "#btnCompSubmit");
  await expect(dialog(page)).toBeVisible();
});
