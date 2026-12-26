import { type Page, expect, test as base } from "playwright/test";
import { SITE } from "../../core/project.js";

export { expect, SITE };

declare global {
  interface Window { copied: string }
}

export const test = base.extend<{ problems: string[] }>({
  problems: [async ({ context }, use) => {
    const problems: string[] = [];
    context.on("weberror", (e) => problems.push(e.error().message));
    context.on("console", (m) => { if (m.type() === "error") problems.push(m.text()); });
    await context.route((url) => url.hostname !== "127.0.0.1", (route) => route.abort());
    await context.route("https://fonts.googleapis.com/**", (route) => route.fulfill({ contentType: "text/css", body: "" }));
    await context.addInitScript(() => {
      window.copied = "";
      if (navigator.clipboard) navigator.clipboard.writeText = async (text) => { window.copied = text; };
    });
    await use(problems);
    expect(problems, "errors on the page").toEqual([]);
  }, { auto: true }],
});

export async function copiedBy(page: Page, act: () => Promise<void>) {
  await page.evaluate(() => { window.copied = ""; });
  await act();
  await expect.poll(() => page.evaluate(() => window.copied)).not.toBe("");
  return page.evaluate(() => window.copied);
}
