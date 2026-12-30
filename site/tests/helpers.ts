import { readFileSync } from "node:fs";
import { type BrowserContext, type BrowserContextOptions, type Page, expect, test as base } from "playwright/test";
import { SITE } from "../../core/project.js";

export { expect, SITE };

declare global {
  interface Window { copied: string; opened?: string; sharedFile?: [string, number]; shareTries?: number; told?: string; willShare?: boolean }
}

async function prepare(context: BrowserContext, problems: string[]) {
  context.on("weberror", (e) => problems.push(e.error().message));
  context.on("console", (m) => { if (m.type() === "error") problems.push(m.text()); });
  context.on("page", (page) => page.on("dialog", (d) => {
    if (page.listenerCount("dialog") === 1) void (d.type() === "beforeunload" ? d.accept() : d.dismiss());
  }));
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

type Visitor = (options?: BrowserContextOptions) => Promise<Page>;
export const test = base.extend<{ problems: string[]; visitor: Visitor }>({
  problems: async ({}, use) => {
    const problems: string[] = [];
    await use(problems);
    expect(problems, "errors on the page").toEqual([]);
  },
  context: async ({ context, problems }, use) => {
    await prepare(context, problems);
    await use(context);
  },
  visitor: async ({ browser, problems, baseURL }, use) => {
    const contexts: BrowserContext[] = [];
    await use(async (options) => {
      const context = await browser.newContext({ baseURL, ...options });
      contexts.push(context);
      await prepare(context, problems);
      return context.newPage();
    });
    await Promise.all(contexts.map((c) => c.close()));
  },
});

export const picture = (page: Page) => page.locator("#composerStage .comp-svg-box svg");
export const boxes = (page: Page) => page.locator("#composerStage [data-node]");
export const source = (page: Page) => page.locator("#mineSource");
export const styleInUse = (page: Page) => page.locator("#stylePicker .pick.active");
export const markup = (page: Page) => picture(page).evaluate((svg) => svg.outerHTML);
export const runsDown = (page: Page) => boxes(page).evaluateAll((all) => {
  const [a, b] = [all[0], all[all.length - 1]].map((box) => box.getBoundingClientRect());
  return b.top - a.top > b.left - a.left;
});
export const starAsk = (page: Page) => page.locator("#toast.toast-offer.show");
export const starLink = (page: Page) => starAsk(page).locator('a[data-visit="github-after-download"]');
export const stored = (page: Page, key: string) => page.evaluate((k) => localStorage.getItem(k) || "", key);

export async function open(page: Page, url: string) {
  await page.goto("about:blank");
  await page.goto(url);
}

export async function paste(page: Page, text: string) {
  await page.evaluate((t) => navigator.clipboard.write([new ClipboardItem({ "text/plain": new Blob([t], { type: "text/plain" }) })]), text);
  await page.keyboard.press("ControlOrMeta+V");
}

async function newestSaved(page: Page) {
  const all = JSON.parse(await stored(page, "dsg_own_diagrams_v1") || "[]") as { id: string; savedAt: string; drawing: object }[];
  return all.reduce((a, b) => (b.savedAt >= a.savedAt ? b : a));
}
export async function drawingNow(page: Page) {
  await fromMenu(page, "#btnCompSave");
  await page.evaluate(() => document.querySelector("#toast")?.classList.remove("show"));
  return JSON.stringify((await newestSaved(page)).drawing);
}
export async function saveAndReopen(page: Page) {
  await fromMenu(page, "#btnCompSave");
  const { id } = await newestSaved(page);
  await page.reload();
  await page.click("#btnModeGallery");
  await page.click(`.card-use[data-open-own="${id}"]`);
}

export async function fromMenu(page: Page, item: string) {
  await page.click("#moreMenu > summary");
  await page.click(item);
}

export async function copiedBy(page: Page, act: () => Promise<void>) {
  await page.evaluate(() => { window.copied = ""; });
  await act();
  await expect.poll(() => page.evaluate(() => window.copied)).not.toBe("");
  return page.evaluate(() => window.copied);
}

export async function downloadedBy(page: Page, act: () => Promise<void>) {
  const [file] = await Promise.all([page.waitForEvent("download"), act()]);
  const path = await file.path();
  return { name: file.suggestedFilename(), path, bytes: readFileSync(path), text: readFileSync(path, "utf8") };
}
