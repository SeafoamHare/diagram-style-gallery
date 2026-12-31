import type { Page } from "playwright/test";
import { config, gallery, recipeOf, templates } from "../../tests/content.js";
import { SITE, boxes, copiedBy, expect, fromMenu, open, picture, source, styleInUse, test } from "./helpers";
const DISCARD = "這張圖還沒存，確定要放棄修改嗎？";
const view = (page: Page) => page.locator("body");
function acceptOnce(page: Page) {
  const asked: string[] = [];
  page.once("dialog", (d) => { asked.push(d.message()); void d.accept(); });
  return asked;
}
const heroStatus = (page: Page) => page.locator("#heroStatus");


async function inTurn(items: Iterable<string>, visit: (path: string) => Promise<void>) {
  const queue = [...items];
  await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await visit(queue.shift() ?? ""); }));
}

async function firstTemplate(page: Page) {
  const id = await page.locator("[data-sample]").first().getAttribute("data-sample");
  return templates.find((template) => template.id === id) ?? templates[0];
}

test("the home page shows the text and the picture it becomes, in several styles", async ({ page }) => {
  await page.goto("./");
  await expect(page).toHaveTitle(/流程圖產生器/);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("#heroText")).toHaveValue(/客戶下單 -> 哪裡有貨？/);
  const styles = await page.locator("[data-hero]").evaluateAll((all) => all.map((button) => button.getAttribute("data-hero")));
  const wanted = (config.home?.styles ?? []).filter((id: string) => gallery.styles.includes(id) && recipeOf(id));
  expect(styles.slice(0, wanted.length)).toEqual(wanted);
  expect(styles.length).toBeGreaterThanOrEqual(5);
  const [first, last] = [styles[0], styles[styles.length - 1]];
  await expect(page.locator("#heroPic img")).toHaveAttribute("src", new RegExp(`/${first}-everyday`));
  await page.click(`[data-hero="${last}"]`);
  await expect(page.locator("#heroPic img")).toHaveAttribute("src", new RegExp(`/${last}-everyday`));
  await expect(page.locator(`[data-hero="${last}"]`)).toBeFocused();
  await page.click("#heroPic");
  await expect(page).toHaveURL(new RegExp(`#style/${last}/everyday$`));
  await expect(page.locator("#inspectorStageWrap svg")).toContainText("包裝出貨");
});

test("the text on the home page is drawn beside it as it is typed, and taken to the maker in that style", async ({ page }) => {
  await page.goto("./");
  const styles = await page.locator("[data-hero]").evaluateAll((all) => all.map((button) => button.getAttribute("data-hero")));
  await page.fill("#heroText", "我的第一步 -> 我的第二步");
  await expect(page.locator("#heroPic svg")).toContainText("我的第二步");
  await expect(heroStatus(page)).toBeHidden();
  await page.fill("#heroText", "我的第一步 -> [");
  await expect(heroStatus(page)).toHaveText(/^第 1 行：/);
  await expect(heroStatus(page)).toHaveClass(/error/);
  await expect(page.locator("#heroPic")).toHaveClass(/is-stale/);
  await expect(page.locator("#heroPic")).toHaveAttribute("data-note", "這是上一版的圖");
  await expect(page.locator("#heroPic svg")).toContainText("我的第二步");
  await page.click(`[data-hero="${styles[2]}"]`);
  await expect(page.locator("#heroPic svg")).toContainText("我的第二步");
  await expect(page.locator("#heroPic")).toHaveClass(/is-stale/);
  await heroStatus(page).locator("button").click();
  await expect(page.locator("#heroText")).toBeFocused();
  expect(await page.locator("#heroText").evaluate((box: HTMLTextAreaElement) => box.value.slice(box.selectionStart, box.selectionEnd))).toBe("我的第一步 -> [");
  await page.fill("#heroText", "我的第一步 -> 我的第三步");
  await expect(heroStatus(page)).toBeHidden();
  await expect(page.locator("#heroPic")).not.toHaveClass(/is-stale/);
  await page.click(`[data-hero="${styles[1]}"]`);
  await expect(page.locator("#heroPic svg")).toContainText("我的第三步");
  await page.click("#btnLang");
  await expect(page.locator("#heroText")).toHaveValue("我的第一步 -> 我的第三步");
  await page.click("#btnLang");
  await page.click("#btnModeComposer");
  await expect(source(page)).toHaveValue("我的第一步 -> 我的第三步");
  await expect(picture(page)).toContainText("我的第三步");
  await expect(styleInUse(page)).toHaveAttribute("data-pick", styles[1] ?? "");
  const [first, second] = await Promise.all([0, 1].map((n) => boxes(page).nth(n).boundingBox()));
  expect(second?.y).toBeGreaterThan((first?.y ?? 0) + (first?.height ?? 0));
});

test("the kind of diagram on the home page swaps an untouched example and follows the line that names a kind", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("[data-hero-kind]")).toHaveText(["流程圖", "架構圖", "時序圖", "狀態圖"]);
  await page.click('[data-hero-kind="sequence"]');
  await expect(page.locator('[data-hero-kind="sequence"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#heroText")).toHaveValue(/^sequenceDiagram/);
  await expect(page.locator("#heroPic svg")).toContainText("驗證服務");
  await page.click('[data-hero-kind="state"]');
  await expect(page.locator("#heroText")).toHaveValue(/stateDiagram-v2/);
  await expect(page.locator("#heroPic svg")).toContainText("待付款");
  await page.click("#btnLang");
  await expect(page.locator("#heroText")).toHaveValue(/Unpaid --> Paid/);
  await expect(page.locator('[data-hero-kind="state"]')).toHaveText("State");
  await page.click("#btnLang");

  const pressed = page.locator('[data-hero-kind][aria-pressed="true"]');
  await page.fill("#heroText", "我的第一步 -> 我的第二步");
  await expect(page.locator("#heroPic svg")).toContainText("我的第二步");
  await expect(pressed).toHaveText("流程圖");
  await page.click('[data-hero-kind="state"]');
  await expect(heroStatus(page)).toHaveText("這是流程圖的寫法，不是狀態圖狀態圖的第一行要寫 stateDiagram-v2");
  await expect(page.locator("#heroPic svg")).toContainText("我的第二步");
  await expect(page.locator("#heroPic")).not.toHaveClass(/is-stale/);
  await page.fill("#heroText", "我的第一步 -> 我的第三步");
  await expect(pressed).toHaveText("流程圖");
  await expect(page.locator("#heroPic svg")).toContainText("我的第三步");
  await page.fill("#heroText", "sequenceDiagram\n  我->>你: 嗨");
  await expect(pressed).toHaveText("時序圖");
  await expect(page.locator("#heroPic svg")).toContainText("嗨");
  await page.click('[data-hero-kind="flowchart"]');
  await expect(page.locator("#heroText")).toHaveValue("sequenceDiagram\n  我->>你: 嗨");
  await expect(heroStatus(page)).toHaveText("這是時序圖的寫法，不是流程圖");
  await page.fill("#heroText", "graph TD\n  甲 --> 乙");
  await expect(pressed).toHaveText("流程圖");
  await page.click('[data-hero-kind="architecture"]');
  await expect(page.locator("#heroPic svg")).toContainText("乙");
  await page.fill("#heroText", "甲 -> 乙\n乙 -> 丙");
  await expect(page.locator("#heroPic svg")).toContainText("丙");
  await expect(pressed).toHaveText("架構圖");
  await page.click('[data-hero-kind="sequence"]');
  await expect(heroStatus(page)).toHaveText("這是流程圖的寫法，不是時序圖時序圖的第一行要寫 sequenceDiagram");
  await page.fill("#heroText", "stateDiagram-v2\n  [*] --> 甲\n  甲 -->");
  await expect(pressed).toHaveText("狀態圖");
  await expect(heroStatus(page)).toHaveText(/^第 3 行：/);
  await expect(page.locator("#heroPic svg")).toContainText("丙");
  await page.fill("#heroText", "");
  await expect(heroStatus(page)).toHaveText("還沒有內容");
});

test("the example on the home page opens in the maker as it is drawn there, top to bottom with its last step marked", async ({ page }) => {
  await page.goto("./");
  await page.click("#btnModeComposer");
  await expect(picture(page)).toContainText("包裝出貨");
  const box = async (name: string) => {
    const one = boxes(page).filter({ hasText: name }).first();
    return { place: await one.boundingBox(), ink: await one.locator("text").first().getAttribute("fill") };
  };
  const [start, step, end] = await Promise.all(["客戶下單", "撿貨", "包裝出貨"].map(box));
  expect(end.place?.y).toBeGreaterThan(step.place?.y ?? 0);
  expect(step.place?.y).toBeGreaterThan(start.place?.y ?? 0);
  expect((await box("調貨")).ink).toBe(step.ink);
  expect(end.ink).not.toBe(step.ink);
});

test("the button on the home page asks before it drops unsaved changes, starts a new diagram, and a saved one stays on its card", async ({ page }) => {
  await page.goto("./");
  await page.click("#btnModeComposer");
  await source(page).fill("請款：\n填單 -> 主管簽核\n主管簽核 -> 會計付款");
  await page.fill("#mineTitle", "我的請款");
  await page.selectOption("#minePaper", { index: 2 });
  await fromMenu(page, "#btnCompSave");
  await page.locator("#mainColor [data-main]").nth(3).click();
  await page.click("#btnModeGallery");
  await page.fill("#heroText", "甲 -> 乙");
  await page.click("#btnModeComposer");
  await expect(view(page)).toHaveAttribute("data-view", "gallery");
  const asked = acceptOnce(page);
  await page.click("#btnModeComposer");
  await expect.poll(() => asked).toEqual([DISCARD]);
  await expect(source(page)).toHaveValue("甲 -> 乙");
  await expect(page.locator("#mineTitle")).toHaveValue("");
  await expect(page.locator("#minePaper")).toHaveValue("");
  await expect(page.locator('#mainColor [aria-pressed="true"]')).toHaveAttribute("data-main", "");
  await expect(styleInUse(page)).toHaveAttribute("data-pick", await page.locator("[data-hero].active").getAttribute("data-hero") ?? "");
  await expect(page.locator("#btnCompUndo")).toBeHidden();
  await page.click("#btnModeGallery");
  await page.click(".card [data-open-own].card-use");
  await expect(source(page)).toHaveValue("請款：\n填單 -> 主管簽核\n主管簽核 -> 會計付款");
  await expect(page.locator("#mineTitle")).toHaveValue("我的請款");
  await expect(page.locator("#minePaper")).not.toHaveValue("");
  await expect(page.locator("#btnCompSave")).toHaveText("更新這張圖");
});

for (const [where, chosen, reach] of [
  ["a style card", "crt", async (page: Page) => { await page.fill("#searchInput", "crt"); await page.click('.card [data-use="crt"]'); }],
  ["the style window", "crt", async (page: Page) => { await page.goto("./#style/crt"); await page.click("#btnSideMine"); }],
  ["the comparison", "crt", async (page: Page) => { await page.goto("./#compare/braun,crt"); await page.locator('#compareBody [data-use="crt"]').click(); }],
  ["the empty slot", "blueprint", async (page: Page) => { await page.click('[data-hero="blueprint"]'); await page.click(".card-invite [data-start-composer]"); }],
  ["the guide to submitting", "blueprint", async (page: Page) => { await page.click('[data-hero="blueprint"]'); await page.locator(".card-invite [data-submit-guide]").click(); await page.locator("dialog [data-start-composer]").click(); }],
] as const) test(`drawing from ${where} asks about unsaved changes, then starts a new diagram`, async ({ page }) => {
  await open(page, "./#composer");
  await source(page).fill("我的第一步\n我的第二步");
  await page.fill("#mineTitle", "我的流程");
  await page.click("#btnModeGallery");
  await page.fill("#heroText", "甲 -> 乙");
  const asked = acceptOnce(page);
  await reach(page);
  await expect.poll(() => asked).toEqual([DISCARD]);
  await expect(page).toHaveURL(/#composer$/);
  await expect(source(page)).toHaveValue("甲 -> 乙");
  await expect(page.locator("#mineTitle")).toHaveValue("");
  await expect(styleInUse(page)).toHaveAttribute("data-pick", chosen);
  await expect(page.locator("#btnCompUndo")).toBeHidden();
  await expect(page.locator("#mineSample > option")).toHaveText(["從範本開始…"]);
});

test("a template asks before it replaces the visitor's unsaved text, and can then be changed at once", async ({ page }) => {
  await open(page, "./#composer");
  await source(page).fill("我的第一步\n我的第二步");
  await expect(picture(page)).toContainText("我的第二步");
  await page.click("#btnModeGallery");
  const template = await firstTemplate(page);
  await page.click(`[data-sample="${template.id}"]`);
  await expect(view(page)).toHaveAttribute("data-view", "gallery");
  const asked = acceptOnce(page);
  await page.click(`[data-sample="${template.id}"]`);
  await expect.poll(() => asked).toEqual([DISCARD]);
  await expect(page).toHaveURL(new RegExp(`#template/${template.id}$`));
  await expect(source(page)).toHaveValue(template.zh.text);
  await expect(picture(page)).not.toContainText("我的第二步");
  await page.selectOption("#mineSample", "login");
  await expect(picture(page)).toContainText("會員登入");
});

test("the English home page is English before any script runs, and all of it works", async ({ page, request, baseURL }) => {
  const html = await (await request.get("./en/")).text();
  expect(html).toContain("<title>Free flowchart maker");
  expect(html).toContain('hreflang="zh-Hant"');
  expect(html.replace(/<a[^>]*id="btnLang".*?<\/a>/, "").match(/[\u4e00-\u9fff]+/g)).toBeNull();

  await page.goto("./en/");
  await expect(page.locator("h1")).toHaveText(/polished flowchart/);
  await expect(page.locator("#heroPic img")).toHaveJSProperty("naturalWidth", 960);
  await page.goto("./en/#style/braun/flowchart");
  await expect(page.frameLocator("#inspectorStageWrap iframe").locator("svg").first()).toBeVisible();
  await page.goto("./en/#template/returns");
  await expect(picture(page)).toContainText("Full refund");
  await page.click("#btnLang");
  await expect(page).toHaveURL(`${baseURL}#template/returns`);
  await expect(page.locator("#btnCompPng")).toHaveText("下載 PNG");
});

test("a guide draws what is pasted into it, and copies a theme", async ({ page }) => {
  await page.goto("./guides/mermaid-to-image.html");
  await page.fill("#pasted", "Sure! Here it is:\n```mermaid\nflowchart TD\n  A[寫好 100%] --> B[貼上]\n```");
  await page.click(".paste .cta");
  await expect(page).toHaveURL(/#draw\/blueprint\//);
  await expect(boxes(page)).toHaveCount(2);
  await page.goto("./en/guides/mermaid-themes.html");
  await expect(page.locator(".themes li")).toHaveCount(54);
  expect(await copiedBy(page, () => page.locator("#memphis [data-copy]").click())).toContain('"theme":"base"');
  await expect(page.locator(".note")).toHaveText("Copied");
});

test("the home page can be read before any script has run", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("./");
  await expect(page.locator(".card")).toHaveCount(13);
  await expect(page.locator("#btnMoreCards")).toBeHidden();
  await expect(page.locator("#heroText")).toContainText("客戶下單");
  const template = await firstTemplate(page);
  await page.click("#heroSamples a");
  await expect(page.locator("h1")).toHaveText(template.zh.page.heading);
  await page.goto("./");
  await page.click("#btnLang");
  await expect(page.locator("h1")).toHaveText(/polished flowchart/);
  await context.close();
});

test("a style's page copies a colour, the description for an AI and the Mermaid theme, and says what inspired it", async ({ page }) => {
  await page.goto("./styles/porcelain.html");
  await expect(page.locator(".from")).toContainText("明代青花瓷");
  expect(await copiedBy(page, () => page.locator(".palette [data-copy]").first().click())).toMatch(/^#[0-9a-f]{6}$/i);
  expect(await copiedBy(page, () => page.click('[aria-controls="prompt"]'))).toContain("青花瓷");
  expect(await copiedBy(page, () => page.click('[aria-controls="theme"]'))).toMatch(/^%%\{init:/);
  expect(await copiedBy(page, () => page.click("[data-share]"))).toBe(`${SITE}styles/porcelain.html`);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /porcelain-everyday\.jpg$/);
});

test("the sentence for an AI and the README command can be copied, in the language of the page", async ({ page }) => {
  await page.goto("./");
  expect(await copiedBy(page, () => page.click('[data-copy-from="aiLine"]'))).toMatch(/^請讀 https:\S+llms\.txt /);
  await page.goto("./en/");
  expect(await copiedBy(page, () => page.click('[data-copy-from="aiLine"]'))).toMatch(/^Read https:\S+llms\.txt /);
  expect(await copiedBy(page, () => page.click('[data-copy-from="readmeLine"]'))).toMatch(/^npx .*--write$/);
  await page.click(".door a[href*=readme]");
  await expect(page.locator("h1")).toContainText("README");
});

test("a kind that cannot be drawn is not sent round in circles", async ({ page }) => {
  await page.goto(`./#draw/blueprint/${encodeURIComponent("erDiagram\n  CUSTOMER ||--o{ ORDER : places")}`);
  const text = await copiedBy(page, async () => { await page.click("#moreMenu > summary"); await page.click("#btnCompCopyPrompt"); });
  expect(text).toContain("改寫成 Mermaid flowchart");
  expect(text).not.toContain("最快的做法");
});

test("every template on the templates page opens as the picture shown there", async ({ page }) => {
  await page.goto("./templates.html");
  const links = await page.locator("section .cta").evaluateAll((all) => all.map((a) => a.getAttribute("href")));
  expect(links.length).toBeGreaterThan(10);
  await page.locator("#complaints .cta").click();
  await expect(picture(page)).toContainText("品保部");
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "mondrian");
});

test("a template's own page leads to both of its pictures, in its style", async ({ page }) => {
  await page.goto("./templates.html");
  await page.locator("#leave-request h2 a").click();
  await expect(page).toHaveURL(/templates\/leave-request\.html$/);
  await expect(page.locator("h1")).toHaveText("請假流程圖");
  const ctas = page.locator(".cta");
  await ctas.nth(0).click();
  await expect(picture(page)).toContainText("經理簽核");
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "matcha");
  await page.goBack();
  await ctas.nth(1).click();
  await expect(picture(page)).toContainText("附上看診收據");
  await expect(styleInUse(page)).toHaveAttribute("data-pick", "matcha");

  await page.goto("./en/templates/order-status.html");
  await page.locator(".cta").nth(1).click();
  await expect(page).toHaveURL(/\/en\/#draw\/concrete-fluted\//);
  await expect(picture(page)).toContainText("refund agreed");
});

test("every address in the sitemap exists, and so does every link on the template and style pages", async ({ request, baseURL }) => {
  const sitemap = await (await request.get("./sitemap.xml")).text();
  const here = (url: string) => url.replace(SITE, String(baseURL));
  const pages = [...sitemap.matchAll(/<loc>([^<]+)/g)].map(([, url]) => here(url));
  expect(pages.filter((p) => p.includes("templates/"))).toHaveLength(42);
  expect(pages.filter((p) => p.includes("/en/styles/"))).toHaveLength(56);
  const targets = new Set(pages);
  await inTurn(pages.filter((p) => /templates|styles|guides/.test(p)), async (path) => {
    const html = await (await request.get(path)).text();
    for (const [, link] of html.matchAll(/ (?:href|src|content(?==.https:))="([^"#]+)/g)) {
      const { href } = new URL(here(link), path);
      if (href.startsWith(String(baseURL))) targets.add(href);
    }
  });
  const missing: string[] = [];
  await inTurn(targets, async (path) => { if ((await request.head(path)).status() !== 200) missing.push(path); });
  expect(missing).toEqual([]);
});
