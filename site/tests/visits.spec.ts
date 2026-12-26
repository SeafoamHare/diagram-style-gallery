import type { Page } from "playwright/test";
import { SITE, expect, test } from "./helpers";

async function online(page: Page, baseURL: string) {
  const sent: URLSearchParams[] = [];
  await page.context().route(`${SITE}**`, async (route) => {
    const response = await fetch(route.request().url().replace(SITE, baseURL));
    await route.fulfill({ status: response.status, contentType: response.headers.get("content-type") ?? "", body: Buffer.from(await response.arrayBuffer()) });
  });
  await page.context().route("https://seafoamhare.goatcounter.com/**", (route) => {
    sent.push(new URL(route.request().url()).searchParams);
    return route.fulfill({ status: 200, body: "" });
  });
  return { sent, names: () => sent.map((q) => q.get("p")) };
}

test("visits and links to GitHub are counted, without what stands after #", async ({ page, baseURL }) => {
  const { sent, names } = await online(page, String(baseURL));
  await page.goto(`${SITE}styles/crt.html?ref=newsletter#secret`);
  await expect.poll(names).toEqual(["/diagram-style-gallery/styles/crt.html"]);
  expect(sent[0].get("q")).toBe("?ref=newsletter");
  await page.locator("footer a", { hasText: "GitHub" }).evaluate((a) => a.addEventListener("click", (e) => e.preventDefault()));
  await page.locator("footer a", { hasText: "GitHub" }).click();
  await expect.poll(names).toEqual(["/diagram-style-gallery/styles/crt.html", "github"]);
  await page.goto(`${SITE}en/templates.html`);
  await expect.poll(names).toHaveLength(3);
  expect(sent[2].get("r")).toBe("");
  for (const query of sent) expect(query.toString()).not.toContain("secret");
});

test("copies of the site and browsers that opted out are not counted", async ({ page, baseURL }) => {
  const { names } = await online(page, String(baseURL));
  await page.goto("./styles/crt.html");
  const told: string[] = [];
  page.on("dialog", (dialog) => { told.push(dialog.message()); void dialog.accept(); });
  await page.goto(`${SITE}styles/crt.html#toggle-goatcounter`);
  await expect.poll(() => told).toHaveLength(1);
  expect(told[0]).toContain("no longer counted");
  await page.goto(`${SITE}styles/swiss.html`);
  await expect(page.locator("h1")).toBeVisible();
  expect(names()).toEqual([]);
  await page.goto(`${SITE}styles/crt.html#toggle-goatcounter`);
  await expect.poll(names).toEqual(["/diagram-style-gallery/styles/crt.html"]);
});
