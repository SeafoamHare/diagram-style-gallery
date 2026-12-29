import type { Page } from "playwright/test";
import { encodeRecipe } from "../../core/link.js";
import { recipeOf } from "../../tests/content.js";
import { boxes, copiedBy, expect, markup, open, picture, runsDown, source, stored, styleInUse, test } from "./helpers";

const MINE = "dsg_my_diagram_v1";
const OLDER = "dsg_my_diagram_kept_v1";
const DRAFT = "dsg_draft_style_v1";
const linkFrom = (page: Page) => copiedBy(page, () => page.click("#btnCompShare"));

test("what was typed and chosen survives closing the page at once", async ({ page, context }) => {
  await page.goto("./#composer");
  await page.click('[data-pick="mondrian"]');
  await source(page).fill("報名\n付款");
  await source(page).pressSequentially("\n結案");
  await page.close();
  const later = await context.newPage();
  await later.goto("./#composer");
  await expect(source(later)).toHaveValue("報名\n付款\n結案");
  await expect(styleInUse(later)).toHaveAttribute("data-pick", "mondrian");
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
  await expect.poll(() => stored(page, MINE)).toContain('"focus":"丙"');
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
  await page.reload();
  await expect(source(page)).toHaveValue(/我改的/);
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "mondrian");

  await open(page, link);
  await expect(source(page)).toHaveValue("甲 -> 乙");
  await page.click("#btnMineRestore");
  await expect(source(page)).toHaveValue(/我改的/);
});

test("opening someone's link leaves the visitor's own work alone", async ({ page, visitor }) => {
  await page.goto("./#composer/mine/crt");
  await page.click('#mainColor [data-main="#b3261e"]');
  await source(page).fill("我 -> 自己");
  await expect(picture(page)).toContainText("自己");
  const draft = await stored(page, DRAFT);

  const sender = await visitor();
  await sender.goto("./#composer/mine/braun");
  const styleOnly = await linkFrom(sender);
  await source(sender).fill("別人 -> 的圖");
  await expect(picture(sender)).toContainText("的圖");
  const withDiagram = await linkFrom(sender);

  await open(page, styleOnly);
  await expect(page.locator("#toast")).toContainText("已套用連結裡的風格");
  await expect(source(page)).toHaveValue("我 -> 自己");
  await open(page, withDiagram);
  await expect(picture(page)).toContainText("的圖");
  expect(await stored(page, DRAFT)).toBe(draft);
  expect(await stored(page, MINE)).toContain("自己");
  await page.click("#btnMineRestore");
  await expect(source(page)).toHaveValue("我 -> 自己");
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
  await page.click("#btnMineRestore");
  await expect(source(page)).toHaveValue("我的 -> 圖");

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

test("a shared picture in another style is still there after a reload", async ({ page, visitor }) => {
  const sender = await visitor();
  await sender.goto("./#composer/mine/crt");
  await source(sender).fill("甲 -> 乙");
  await expect(boxes(sender)).toHaveCount(2);
  await page.goto(await linkFrom(sender));
  await page.click('[data-pick="mondrian"]');
  await page.reload();
  await expect(source(page)).toHaveValue("甲 -> 乙");
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "mondrian");
});

test("a broken link says so", async ({ page }) => {
  await page.goto("./#r/garbage");
  await expect(page.locator("#toast")).toContainText("無法讀取");
  await expect(picture(page)).toBeVisible();
});

test("two tabs never overwrite each other with something older", async ({ page, context }) => {
  await page.goto("./#composer");
  await source(page).fill("A -> B");
  await expect(boxes(page)).toHaveCount(2);
  const other = await context.newPage();
  await other.goto("./#composer");
  await source(page).fill("A -> B\nB -> 新的一行");
  await expect(source(other)).toHaveValue(/新的一行/);
  await boxes(other).last().click();
  await other.click("#btnBoxFocus");
  await expect.poll(() => stored(other, MINE)).toContain('"focus"');
  expect(await stored(page, MINE)).toContain("新的一行");

  await page.click('[data-pick="mondrian"]');
  await expect(styleInUse(other)).toHaveAttribute("data-pick", "mondrian");
  await page.evaluate(() => {
    const input = document.querySelector("#mainColorInput");
    for (let i = 0; i < 25; i++) {
      input.value = `#${(0x201000 + i * 0x050301).toString(16)}`;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
  const last = `#${(0x201000 + 24 * 0x050301).toString(16)}`;
  await expect(page.locator("#mainColorInput")).toHaveValue(last);
  await expect(other.locator("#mainColorInput")).toHaveValue(last);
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
    await page.reload();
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

test("a tab that shows a template keeps what another tab has put aside", async ({ page, context }) => {
  await page.goto("./#template/returns");
  await expect(picture(page)).toBeVisible();
  const other = await context.newPage();
  await other.goto("./#composer");
  await source(other).fill("要緊的 -> 圖");
  await expect(boxes(other)).toHaveCount(2);
  await other.locator("#mineSample").selectOption({ index: 1 });
  await expect.poll(() => stored(other, OLDER)).toContain("要緊的");

  await expect(page.locator("#btnMineRestore")).toBeVisible();
  await source(page).pressSequentially("\n再加一步");
  await page.locator("#mineSample").selectOption({ label: await page.locator("#mineSample optgroup").last().locator("option").last().innerText() });
  await expect.poll(() => stored(page, OLDER)).toContain("再加一步");
  expect(await stored(page, OLDER)).toContain("要緊的");
});

test("a saved diagram that cannot be read does not keep the page from opening", async ({ page, problems }) => {
  await page.addInitScript(() => {
    const { replace } = String.prototype;
    String.prototype.replace = function (...args) {
      if (this.includes("BOOM")) throw new Error("no way to read this");
      return replace.apply(this, args);
    };
  });
  await page.goto("./");
  await page.evaluate((key) => localStorage.setItem(key, JSON.stringify({ source: "flowchart LR\nBOOM --> B", title: "" })), MINE);
  await open(page, "./#composer");
  await expect(source(page)).toHaveValue("flowchart LR\nBOOM --> B");
  await expect(page.locator("#mineStatus")).toContainText("第 1 行");
  await expect(page.locator("#stylePicker .pick").first()).toBeVisible();
  await source(page).fill("A -> B");
  await expect(boxes(page)).toHaveCount(2);
  expect(problems.every((problem) => problem.includes("no way to read this"))).toBe(true);
  problems.length = 0;
});
