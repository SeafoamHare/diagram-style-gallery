import { readFileSync } from "node:fs";
import { join } from "node:path";
import { boxes, downloadedBy, expect, open, picture, source, stored, test } from "./helpers.js";

const SITE = "https://seafoamhare.github.io/diagram-style-gallery/";
const ROOT = join(__dirname, "../..");
const COUNTING = readFileSync(join(ROOT, "visits.js"), "utf8").replace(/const CODE = "[^"]*"/, 'const CODE = "test"');

// Serves this folder under the real address, with counting on, and keeps what would have been sent.
async function online(page) {
  const sent = [];
  const context = page.context();
  await context.route(`${SITE}**`, (route) => {
    const path = new URL(route.request().url()).pathname.replace("/diagram-style-gallery/", "").replace(/(^|\/)$/, "$1index.html");
    route.fulfill({ path: join(ROOT, path) });
  });
  await context.route("**/visits.js", (route) => route.fulfill({ contentType: "text/javascript", body: COUNTING }));
  await context.route("https://test.goatcounter.com/**", (route) => {
    sent.push(new URL(route.request().url()));
    route.fulfill({ status: 200, body: "" });
  });
  return { urls: sent, names: () => sent.map((u) => u.searchParams.get("p")) };
}

test("visits and buttons are counted, and never what the visitor wrote", async ({ page }) => {
  const sent = await online(page);
  await open(page, `${SITE}?ref=newsletter#draw/blueprint/${encodeURIComponent("機密甲 -> 機密乙")}`);
  await expect(picture(page)).toContainText("機密乙");
  await expect.poll(sent.names).toEqual(["/diagram-style-gallery/"]); // someone else's diagram is not a drawing
  expect(sent.urls[0].searchParams.get("q")).toBe("?ref=newsletter");

  await source(page).fill("機密甲 -> 機密乙\n機密乙 -> 機密丙");
  await expect(boxes(page)).toHaveCount(3);
  await source(page).fill("機密甲 -> 機密乙\n機密乙 -> 機密丁");
  await expect(picture(page)).toContainText("機密丁");
  await downloadedBy(page, () => page.click("#btnCompPng"));
  await expect(page.locator("#starAsk")).toBeVisible();
  await page.locator("#starAskLink").evaluate((a) => a.addEventListener("click", (e) => e.preventDefault()));
  await page.click("#starAskLink");
  await expect(page.locator("#starAsk")).toBeHidden();
  await page.click("#btnCompShare");
  await page.locator("#headerGithub").evaluate((a) => a.addEventListener("click", (e) => e.preventDefault()));
  await page.click("#headerGithub");
  await expect.poll(sent.names).toEqual(["/diagram-style-gallery/", "draw", "download-png", "github-after-download", "share-link", "github-header"]);
  for (const url of sent.urls) expect(decodeURIComponent(url.href)).not.toMatch(/機密|#|blueprint/);
});

test("the other pages and the templates are counted too", async ({ page }) => {
  const sent = await online(page);
  await page.goto(`${SITE}styles/crt.html`);
  await expect.poll(sent.names).toEqual(["/diagram-style-gallery/styles/crt.html"]);
  await page.goto(`${SITE}en/templates.html`);
  await page.locator("#returns .cta").click();
  await expect(picture(page)).toContainText("Full refund");
  await expect.poll(() => sent.names().slice(1)).toEqual(["/diagram-style-gallery/en/templates.html", "/diagram-style-gallery/en/", "template-returns"]);
  expect(sent.urls.map((u) => u.searchParams.get("r") || "")).toEqual(["", "", "", ""]); // moving around the site is not a referral
});

test("copies of the site and browsers that opted out are not counted", async ({ page }) => {
  const sent = await online(page);
  await page.goto("/");
  await expect(page.locator(".card").first()).toBeVisible();
  await page.addInitScript(() => { window.alert = (text) => { window.told = text; }; });
  await open(page, `${SITE}#toggle-goatcounter`);
  await expect.poll(() => page.evaluate(() => window.told)).toContain("no longer counted");
  await open(page, SITE);
  await expect(page.locator(".card").first()).toBeVisible();
  expect(sent.names()).toEqual([]);
  await open(page, `${SITE}#toggle-goatcounter`);
  await expect.poll(sent.names).toEqual(["/diagram-style-gallery/"]);
});

test("the star is asked for once, after the first picture", async ({ page }) => {
  await page.goto("/#composer");
  await source(page).fill("報名\n付款");
  await expect(boxes(page)).toHaveCount(2);
  await expect(page.locator("#starAsk")).toBeHidden();
  await page.click("#btnCompCopyImage");
  await expect(page.locator("#starAsk")).toBeVisible();
  await page.click("#btnStarAskClose");
  await expect(page.locator("#starAsk")).toBeHidden();
  await expect(page.locator("#btnCompPng")).toBeFocused();
  await downloadedBy(page, () => page.click("#btnCompPng"));
  await page.reload();
  await downloadedBy(page, () => page.click("#btnCompPng"));
  await expect(page.locator("#toast")).toContainText("已下載");
  await expect(page.locator("#starAsk")).toBeHidden();
  expect(await stored(page, "dsg_star_asked_v1")).toBe("1");
});

test("everything works when a blocker removes the counting", async ({ page }) => {
  await page.route("**/visits.js", (route) => route.fulfill({ contentType: "text/javascript", body: "" }));
  await page.goto("/#composer");
  await source(page).fill("報名\n付款");
  await expect(boxes(page)).toHaveCount(2);
  expect((await downloadedBy(page, () => page.click("#btnCompPng"))).name).toBe("報名.png");
  await expect(page.locator("#starAsk")).toBeVisible();
});
