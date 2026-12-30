import type { Page } from "playwright/test";
import { encodeRecipe } from "../../core/link.js";
import { recipeOf } from "../../tests/content.js";
import { boxes, copiedBy, drawingNow, expect, fromMenu, markup, open, picture, runsDown, saveAndReopen, source, styleInUse, test } from "./helpers";

const linkFrom = (page: Page) => copiedBy(page, () => page.click("#btnCompShare"));

test("closing the page asks first when something is not saved, and what was not saved does not come back", async ({ page, context }) => {
  await page.goto("./#composer");
  await page.click('[data-pick="mondrian"]');
  await source(page).fill("報名\n付款");
  await expect(boxes(page)).toHaveCount(2);
  const asked = page.waitForEvent("dialog");
  await page.close({ runBeforeUnload: true });
  const dialog = await asked;
  expect(dialog.type()).toBe("beforeunload");
  await dialog.accept();

  const later = await context.newPage();
  await later.goto("./#composer");
  await expect(source(later)).toHaveValue("");
  await expect(styleInUse(later)).not.toHaveAttribute("data-pick", "mondrian");
  await source(later).fill("報名\n付款");
  await expect(boxes(later)).toHaveCount(2);
  await fromMenu(later, "#btnCompSave");
  let isAsked = false;
  later.on("dialog", (d) => { isAsked = true; void d.accept(); });
  await later.close({ runBeforeUnload: true });
  await expect.poll(() => later.isClosed()).toBe(true);
  expect(isAsked).toBe(false);
});

test("a link shows exactly what the sender saw", async ({ page, visitor }) => {
  await page.goto("./#composer/mine/crt");
  await source(page).fill("甲 -> 乙\n乙 -> 丙");
  await expect(boxes(page)).toHaveCount(3);
  await page.click("#btnMineFlip");
  await expect.poll(() => runsDown(page)).toBe(true);
  await boxes(page).last().click();
  await page.click("#btnBoxFocus");
  await page.click("#boxEdit .btn-accent");
  await expect.poll(() => drawingNow(page)).toContain('"focus":"丙"');
  await page.click('#mainColor [data-main="#b3261e"]');
  const sent = await markup(page);
  const link = await linkFrom(page);

  const friend = await visitor();
  await friend.goto(link);
  await expect(source(friend)).toHaveValue("甲 -> 乙\n乙 -> 丙");
  expect(await markup(friend)).toBe(sent);
  await friend.reload();
  await expect(friend).toHaveURL(link);
  await expect(source(friend)).toHaveValue("甲 -> 乙\n乙 -> 丙");
});

test("changes to a shared diagram become the visitor's own", async ({ page, visitor }) => {
  const sender = await visitor();
  await sender.goto("./#composer/mine/crt");
  await source(sender).fill("甲 -> 乙");
  await expect(boxes(sender)).toHaveCount(2);
  const link = await linkFrom(sender);

  await page.goto(link);
  await source(page).fill("甲 -> 乙\n乙 -> 我改的");
  await page.click('[data-pick="mondrian"]');
  await expect(page).toHaveURL(/#composer$/);
  await saveAndReopen(page);
  await expect(source(page)).toHaveValue(/我改的/);
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "mondrian");
});

test("someone's link asks before it replaces unsaved work, and a style alone leaves the work as it is", async ({ page, visitor }) => {
  await page.goto("./#composer/mine/crt");
  await page.click('#mainColor [data-main="#b3261e"]');
  await source(page).fill("我 -> 自己");
  await expect(picture(page)).toContainText("自己");

  const sender = await visitor();
  await sender.goto("./#composer/mine/braun");
  const styleOnly = await linkFrom(sender);
  await source(sender).fill("別人 -> 的圖");
  await expect(picture(sender)).toContainText("的圖");
  const withDiagram = await linkFrom(sender);

  await page.goto(styleOnly);
  await expect(page.locator("#toast")).toContainText("已套用連結裡的風格");
  await expect(source(page)).toHaveValue("我 -> 自己");
  await page.goto(withDiagram);
  await expect(page).toHaveURL(/#composer$/);
  await expect(source(page)).toHaveValue("我 -> 自己");
  page.once("dialog", (d) => d.accept());
  await page.goto(withDiagram);
  await expect(picture(page)).toContainText("的圖");
  await expect(source(page)).toHaveValue("別人 -> 的圖");
});

test("a link written by hand or by an AI opens the finished picture", async ({ page }) => {
  await open(page, "./#composer");
  await source(page).fill("我的 -> 圖");
  await page.click('[data-pick="matcha"]');
  const text = "---\ntitle: 付款 / 退款\n---\nflowchart TD\n  a([下單]) --> b[付款<br/>POST /pay]:::core";
  await open(page, `./#draw/mondrian/${encodeURIComponent(text).replace(/%2F/g, "/")}`);
  await expect(picture(page)).toContainText("POST /pay");
  await expect(source(page)).toHaveValue(text);
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "mondrian");
  await expect(page).toHaveURL(/#draw\/mondrian/);
  await source(page).fill(`${text}\n  b --> c[寄信]`);
  await expect(page).toHaveURL(/#composer$/);

  await open(page, "./#draw/no-such-style/A%20-%3E%20B");
  await expect(boxes(page)).toHaveCount(2);
  await expect(page.locator("#toast")).toContainText("找不到");
  await open(page, "./#draw/ukiyo-e/折扣 50% -> 結帳");
  await expect(picture(page)).toContainText("折扣 50%");
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "ukiyoe");
  await open(page, "./#draw/crt/");
  await expect(page.locator("#toast")).toContainText("沒有圖的文字");
  await expect(page).toHaveURL(/#composer$/);
});

test("a link that cannot be drawn says why, and gives the assistant its mistake back", async ({ page }) => {
  await page.goto("./#composer");
  await source(page).fill("我的 -> 圖");
  await expect(picture(page)).toContainText("我的");
  await open(page, `./#draw/crt/${encodeURIComponent("flowchart TD\n  A[開始 --> B")}`);
  await expect(page.locator("#mineStatus")).toContainText("第 2 行");
  await expect(picture(page)).toHaveCount(0);
  const said = await copiedBy(page, () => page.click("#btnMineAsk"));
  expect(said).toContain("A[開始 --> B");
  expect(said).toContain("#draw/crt/");
});

test("a broken link says so", async ({ page }) => {
  await page.goto("./#r/garbage");
  await expect(page.locator("#toast")).toContainText("無法讀取");
  await expect(picture(page)).toBeVisible();
});

test("two tabs each keep their own unsaved diagram, and a saved one shows up in both", async ({ page, context }) => {
  await page.goto("./#composer");
  await source(page).fill("A -> B");
  await expect(boxes(page)).toHaveCount(2);
  const other = await context.newPage();
  await other.goto("./#composer");
  await expect(source(other)).toHaveValue("");
  await source(other).fill("X -> Y");
  await expect(boxes(other)).toHaveCount(2);
  await expect(source(page)).toHaveValue("A -> B");
  await fromMenu(page, "#btnCompSave");
  await other.click("#btnModeGallery");
  await expect(other.locator(".brass-mat")).toHaveCount(1);
  await other.click("#btnModeComposer");
  await expect(source(page)).toHaveValue("A -> B");
});

test("switching the language right after typing keeps the text", async ({ page }) => {
  await page.goto("./#composer");
  await page.evaluate(() => {
    const box = document.querySelector("#mineSource");
    box.value = "快 -> 打字";
    box.dispatchEvent(new Event("input", { bubbles: true }));
    document.querySelector("#btnLang").click();
  });
  await expect(page.locator("#btnLang")).toHaveText("中文");
  await expect(source(page)).toHaveValue("快 -> 打字");
  await expect(picture(page)).toContainText("打字");
});

const CHANGES: [string, (page: Page) => Promise<void>][] = [
  ["mending the contrast", (page) => page.click("#wcagBadge")],
  ["shuffling the materials", async (page) => {
    await page.click("#advanced > summary");
    await page.click("#btnCompShuffle");
  }],
  ["moving a slider", async (page) => {
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="wall"]');
    await page.fill('[data-range="wallIntensity"]', "0.24");
  }],
  ["choosing any colour", async (page) => {
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="nodes"]');
    await page.fill('[data-color-field="nodeSurface"]', "#ffe9c7");
  }],
];
for (const [name, change] of CHANGES) {
  test(`a style from a link becomes the visitor's own by ${name}`, async ({ page }) => {
    const recipe = { ...recipeOf("concrete-fluted"), wallColor: "#808080" };
    await page.goto(`./#r/${encodeRecipe({ name: "別人的", diagram: "mine", recipe })}`);
    await expect(page.locator("#wcagBadge")).toBeVisible();
    const sent = await markup(page);
    await change(page);
    await expect(page).toHaveURL(/#composer$/);
    await expect.poll(() => markup(page)).not.toBe(sent);
    const mine = await markup(page);
    await saveAndReopen(page);
    await expect(picture(page)).toBeVisible();
    expect(await markup(page)).toBe(mine);
  });
}

test("mending the contrast works in one go", async ({ page }) => {
  for (const wallColor of ["#808080", "#c0392b"]) {
    await open(page, `./#r/${encodeRecipe({ name: "灰牆", diagram: "mine", recipe: { ...recipeOf("blueprint"), wallColor } })}`);
    await page.click("#wcagBadge");
    await expect(page.locator("#wcagBadge")).toBeHidden();
    expect(await markup(page)).toContain(wallColor);
  }
});

test("a saved diagram that cannot be read does not keep the page from opening", async ({ page, problems }) => {
  await page.addInitScript(() => {
    const { replace } = String.prototype;
    String.prototype.replace = function (...args) {
      if (this.includes("BOOM")) throw new Error("no way to read this");
      return replace.apply(this, args);
    };
  });
  await page.goto("./#composer");
  await source(page).fill("flowchart LR\nB00M --> B");
  await page.fill("#mineTitle", "壞掉的圖");
  await expect(boxes(page)).toHaveCount(2);
  await fromMenu(page, "#btnCompSave");
  await page.evaluate(() => localStorage.setItem("dsg_own_diagrams_v1", (localStorage.getItem("dsg_own_diagrams_v1") ?? "").replaceAll("B00M", "BOOM")));
  await open(page, "./");
  await expect(page.locator(".card-use[data-open-own]")).toHaveCount(1);
  await page.click(".card-use[data-open-own]");
  await expect(source(page)).toHaveValue("flowchart LR\nBOOM --> B");
  await expect(page.locator("#mineStatus")).toContainText("第 1 行");
  await expect(page.locator("#stylePicker .pick").first()).toBeVisible();
  await source(page).fill("A -> B");
  await expect(boxes(page)).toHaveCount(2);
  expect(problems.every((problem) => problem.includes("no way to read this"))).toBe(true);
  problems.length = 0;
});
