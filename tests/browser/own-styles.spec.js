import { copiedBy, expect, fromMenu, open, picture, source, styleInUse, test } from "./helpers.js";

const own = (page) => page.locator(".card .pill-custom");
const toast = (page) => page.locator("#toast");
const dialog = (page) => page.locator("#submitDialog");

test("own styles are saved, renamed and deleted", async ({ page }) => {
  await page.goto("/#composer/mine/braun");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSave");
  await expect(toast(page)).toContainText("已存成");
  await page.click('#mainColor [data-main="#b3261e"]');
  await expect(page.locator("#btnCompSave")).toHaveText("更新這套風格");
  await fromMenu(page, "#btnCompSaveNew");

  await page.click("#btnModeGallery");
  await expect(own(page)).toHaveCount(2);
  page.on("dialog", (d) => d.accept("公司風格"));
  await page.locator("[data-rename-custom]").first().click();
  await expect(page.locator(".card").first()).toContainText("公司風格");
  await page.click("#btnModeComposer");
  await expect(page.locator("#stylePicker .pick").first()).toContainText("公司風格");
  await expect(styleInUse(page)).toContainText("公司風格");

  await page.click("#btnModeGallery");
  await page.locator(".card").first().hover();
  await page.locator(".card [data-fav]").first().click();
  await expect(page.locator("#btnFavOnly")).toBeVisible();
  await page.locator("[data-del-custom]").first().click();
  await expect(own(page)).toHaveCount(1);
  await expect(page.locator("#btnFavOnly")).toBeHidden(); // its star went with it
});

test("the menu works by keyboard and gives the focus back", async ({ page }) => {
  await page.goto("/#composer");
  await page.focus("#moreMenu > summary");
  await page.keyboard.press("Enter");
  for (let i = 0; i < 5; i++) await page.keyboard.press("Tab");
  await expect(page.locator("#btnCompSave")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(toast(page)).toContainText("已存成");
  await expect(page.locator("#moreMenu > summary")).toBeFocused();
});

test("only a changed style with a name can be submitted", async ({ page }) => {
  await page.goto("/#composer/mine/braun");
  await fromMenu(page, "#btnCompSubmit");
  await expect(toast(page)).toContainText("和圖鑑裡的一樣");
  await expect(dialog(page)).toBeHidden();

  await page.click('#mainColor [data-main="#5b3fa8"]');
  await fromMenu(page, "#btnCompSubmit");
  await expect(dialog(page)).toBeVisible();
  await page.focus("#submitName");
  await page.keyboard.press("Enter"); // sends the form, which asks for the name first
  await expect(page.locator("#submitError")).toHaveText("請先取個名字");
  await page.fill("#submitName", "測試");
  await page.keyboard.press("Enter"); // the card needs its one sentence, too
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
  expect(JSON.parse(url.searchParams.get("recipe")).recipe.eyebrowTag).toBe("測試"); // no longer the name of the style it came from
  await page.goto(`/${new URL(url.searchParams.get("preview")).hash}`); // what the reviewer sees
  await expect(picture(page)).toContainText("包裝出貨");
  expect(JSON.parse(url.searchParams.get("recipe"))).toMatchObject({ name: "測試", recipe: { accentColor: expect.any(String) } });
});

test("a template does not cover up the visitor's own diagram", async ({ page }) => {
  await open(page, "/#composer");
  await source(page).fill("一 -> 二");
  await page.selectOption("#mineSample", "order-system");
  await expect(source(page)).toHaveValue(/PostgreSQL/);
  await expect(page).toHaveURL(/#template\/order-system$/); // reloading or copying the address shows the same
  await page.click('[data-pick="mondrian"]');
  await page.reload();
  await expect(source(page)).toHaveValue(/PostgreSQL/);
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "mondrian");
  await open(page, "/#composer");
  await expect(source(page)).toHaveValue("一 -> 二");
  await expect(page.locator("#btnMineRestore")).toBeHidden();
});

test("an accepted style is shown with its maker, its own words and its own page", async ({ page, baseURL }) => {
  await page.route("**/catalog.js", async (route) => {
    const response = await route.fetch();
    const entry = { id: "night-market", name: "夜市招牌", inspiration: "夜市招牌的黃底紅字", author: "octocat", page: "styles/night-market.html", recipe: { wallColor: "#fff7f0", accentColor: "#c2185b" } };
    await route.fulfill({ response, body: `${await response.text()}\nwindow.DIAGRAM_GALLERY_CATALOG.community.push(${JSON.stringify(entry)});` });
  });
  await page.goto("/");
  await page.click('[data-cat="community"]');
  const card = page.locator(".card", { hasText: "夜市招牌" });
  await expect(card).toContainText("@octocat");
  await expect(card.locator(".card-summary")).toHaveText("夜市招牌的黃底紅字");
  await expect(card.locator("svg")).toContainText("包裝出貨");
  await card.locator(".stage-link").click();
  expect(await copiedBy(page, () => page.click("#btnInspShare"))).toBe(`${baseURL}styles/night-market.html`);
  await page.goto("/#composer/mine/night-market"); // the button on that page
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "night-market");
});
