import { readFileSync } from "node:fs";
import { test as base, expect } from "playwright/test";

export { expect };

async function prepare(context, problems) {
  // The page must look after itself: script errors, missing files and injected scripts fail the test.
  context.on("weberror", (e) => problems.push(e.error().message));
  context.on("console", (m) => { if (m.type() === "error") problems.push(m.text()); });
  // Tests stay on this machine: nothing reaches GitHub, and Google Fonts are answered with an empty sheet.
  await context.route((url) => /^https?:$/.test(url.protocol) && url.hostname !== "127.0.0.1", (route) => route.abort());
  await context.route("https://fonts.googleapis.com/**", (route) => route.fulfill({
    contentType: "text/css", headers: { "access-control-allow-origin": "*" }, body: "",
  }));
  await context.addInitScript(() => {
    window.alert = () => console.error("a script inside the visitor's text was run");
    window.copied = "";
    if (navigator.clipboard) navigator.clipboard.writeText = async (text) => { window.copied = text; };
  });
}

export const test = base.extend({
  problems: async ({}, use) => {
    const problems = [];
    await use(problems);
    expect(problems, "errors on the page").toEqual([]);
  },
  context: async ({ context, problems }, use) => {
    await prepare(context, problems);
    await use(context);
  },
  // Opens the site as someone else, with nothing stored.
  visitor: async ({ browser, problems }, use) => {
    const contexts = [];
    await use(async (options) => {
      const context = await browser.newContext(options);
      contexts.push(context);
      await prepare(context, problems);
      return context.newPage();
    });
    await Promise.all(contexts.map((c) => c.close()));
  },
});

/* ---- What a visitor sees ---- */
export const picture = (page) => page.locator("#composerStage .comp-svg-box svg");
// The sample shown before there is any text has four boxes too: wait for a word of your own diagram instead.
export const boxes = (page) => page.locator("#composerStage [data-node]");
export const source = (page) => page.locator("#mineSource");
export const styleInUse = (page) => page.locator("#stylePicker .pick.active");
export const markup = (page) => picture(page).evaluate((svg) => svg.outerHTML);
export const runsDown = (page) => boxes(page).evaluateAll((all) => {
  const [a, b] = [all[0], all.at(-1)].map((box) => box.getBoundingClientRect());
  return b.top - a.top > b.left - a.left;
});
export const stored = (page, key) => page.evaluate((k) => localStorage.getItem(k) || "", key);

/* ---- What a visitor does ---- */
// A fresh load, even when only the part after # differs.
export async function open(page, url) {
  await page.goto("about:blank");
  await page.goto(url);
}

export async function paste(page, text) {
  await page.evaluate((t) => navigator.clipboard.write([new ClipboardItem({ "text/plain": new Blob([t], { type: "text/plain" }) })]), text);
  await page.keyboard.press("ControlOrMeta+V");
}

export async function fromMenu(page, item) {
  await page.click("#moreMenu > summary");
  await page.click(item);
}

export async function copiedBy(page, action) {
  await page.evaluate(() => { window.copied = ""; });
  await action();
  await expect.poll(() => page.evaluate(() => window.copied)).not.toBe("");
  return page.evaluate(() => window.copied);
}

export async function downloadedBy(page, action) {
  const [file] = await Promise.all([page.waitForEvent("download"), action()]);
  const path = await file.path();
  return { name: file.suggestedFilename(), path, bytes: readFileSync(path), text: readFileSync(path, "utf8") };
}
