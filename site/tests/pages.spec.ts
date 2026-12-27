import { SITE, copiedBy, expect, test } from "./helpers";

test("a style's page copies a colour, the description for an AI and the Mermaid theme", async ({ page }) => {
  await page.goto("./styles/porcelain.html");
  await expect(page.locator(".from")).toContainText("明代青花瓷");
  expect(await copiedBy(page, () => page.locator(".palette [data-copy]").first().click())).toMatch(/^#[0-9a-f]{6}$/i);
  expect(await copiedBy(page, () => page.click('[aria-controls="prompt"]'))).toContain("青花瓷");
  expect(await copiedBy(page, () => page.click('[aria-controls="theme"]'))).toMatch(/^%%\{init:/);
  expect(await copiedBy(page, () => page.click("[data-share]"))).toBe(`${SITE}styles/porcelain.html`);
  await expect(page.locator(".note")).toHaveText("已複製");
});

test("a style can tell the thinking behind it, and its window leads there", async ({ page }) => {
  await page.goto("./#style/singapore/everyday");
  await page.locator("#inspectorSidebar").getByRole("link", { name: "設計理念" }).click();
  await expect(page).toHaveURL(/\/styles\/singapore\.html#story$/);
  await expect(page.locator("#story")).toBeInViewport();
  await expect(page.locator("#story p")).toHaveCount(3);
  await expect(page.locator("#story li a").first()).toHaveAttribute("href", /^https:/);
  await page.getByRole("link", { name: "English" }).click();
  await expect(page.locator("#story h2")).toHaveText("Design notes");
  await page.goto("./styles/matcha.html");
  await expect(page.locator("#story")).toHaveCount(0);
});

test("a guide passes on what is pasted into it, and copies a theme", async ({ page }) => {
  const answer = "Sure! Here it is:\n```mermaid\nflowchart TD\n  A[寫好 100%] --> B[貼上]\n```";
  await page.goto("./guides/mermaid-to-image.html");
  await page.click(".paste .cta");
  await expect(page.locator("#pasted")).toBeFocused();
  await page.fill("#pasted", answer);
  await page.click(".paste .cta");
  await expect(page).toHaveURL(/\/diagram-style-gallery\/#draw\/blueprint\//);
  expect(decodeURIComponent(new URL(page.url()).hash)).toBe(`#draw/blueprint/${answer}`);

  await page.goto("./en/guides/mermaid-themes.html");
  await expect(page.locator(".themes li")).toHaveCount(53);
  expect(await copiedBy(page, () => page.locator("#memphis [data-copy]").click())).toContain('"theme":"base"');
  await expect(page.locator(".note")).toHaveText("Copied");
});

test("templates lead from the list to a page of their own and to the other language", async ({ page }) => {
  await page.goto("./templates.html");
  await page.locator("#leave-request h2 a").click();
  await expect(page).toHaveURL(/templates\/leave-request\.html$/);
  await expect(page.locator("h1")).toHaveText("請假流程圖");
  await expect(page.locator(".cta").first()).toHaveAttribute("href", /\/diagram-style-gallery\/#template\/leave-request\/matcha$/);
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/templates\/leave-request\.html$/);
});

test("pages fit a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["styles/crt.html", "en/styles/dubai.html", "en/templates.html", "templates/returns.html", "guides/mermaid-in-readme.html"]) {
    await page.goto(`./${path}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(390);
  }
});

test("every address in the sitemap exists, and so does every link on those pages", async ({ request, baseURL }) => {
  const base = String(baseURL);
  const pages = [...(await (await request.get("./sitemap.xml")).text()).matchAll(/<loc>([^<]+)/g)].map(([, url]) => url.replace(SITE, base));
  expect(pages).toHaveLength(164);
  const targets = new Set(pages);
  const each = async (urls: string[], work: (url: string) => Promise<void>) => { while (urls.length) await Promise.all(urls.splice(0, 16).map(work)); };
  await each([...pages], async (url) => {
    const html = await (await request.get(url)).text();
    for (const [, link] of html.matchAll(/ (?:href|src|content)="((?:https?:\/)?\/[^"#]+)/g)) {
      const whole = new URL(link, url).href.replace(SITE, base);
      if (whole.startsWith(new URL(base).origin)) targets.add(whole);
    }
  });
  expect(targets.size).toBeGreaterThan(500);
  const missing: string[] = [];
  await each([...targets], async (url) => { if ((await request.head(url)).status() !== 200) missing.push(url); });
  expect(missing).toEqual([]);
});
