import type { Locator, Page } from "playwright/test";
import { SITE, boxes, copiedBy, downloadedBy, expect, open, picture, source, stored, test } from "./helpers";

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

async function clickWithoutLeaving(link: Locator) {
  await link.evaluate((a) => a.addEventListener("click", (e) => e.preventDefault()));
  await link.click();
}

test("visits and buttons are counted, and never what the visitor wrote", async ({ page, baseURL }) => {
  const { sent, names } = await online(page, String(baseURL));
  await open(page, `${SITE}?ref=newsletter#draw/blueprint/${encodeURIComponent("機密甲 -> 機密乙")}`);
  await expect(picture(page)).toContainText("機密乙");
  await expect.poll(names).toEqual(["/diagram-style-gallery/"]);
  expect(sent[0].get("q")).toBe("?ref=newsletter");

  await source(page).fill("機密甲 -> 機密乙\n機密乙 -> 機密丙");
  await expect(boxes(page)).toHaveCount(3);
  await source(page).fill("機密甲 -> 機密乙\n機密乙 -> 機密丁");
  await expect(picture(page)).toContainText("機密丁");
  await downloadedBy(page, () => page.click("#btnCompPng"));
  await expect(page.locator("#starAsk")).toBeVisible();
  await clickWithoutLeaving(page.locator("#starAskLink"));
  await expect(page.locator("#starAsk")).toBeHidden();
  await page.click("#btnCompShare");
  await clickWithoutLeaving(page.locator("#headerGithub"));
  await expect.poll(names).toEqual(["/diagram-style-gallery/", "draw", "download-png", "github-after-download", "share-link", "github-header"]);
  for (const query of sent) expect(decodeURIComponent(query.toString())).not.toMatch(/機密|#|blueprint/);
});

test("a template that is opened is counted", async ({ page, baseURL }) => {
  const { sent, names } = await online(page, String(baseURL));
  await page.goto(`${SITE}en/templates.html`);
  await page.locator("#returns .cta").click();
  await expect(picture(page)).toContainText("Full refund");
  await expect.poll(names).toEqual(["/diagram-style-gallery/en/templates.html", "/diagram-style-gallery/en/", "template-returns"]);
  expect(sent.map((q) => q.get("r") ?? "")).toEqual(["", "", ""]);
});

test("visits and links to GitHub are counted, without what stands after #", async ({ page, baseURL }) => {
  const { sent, names } = await online(page, String(baseURL));
  await page.goto(`${SITE}styles/crt.html?ref=newsletter#secret`);
  await expect.poll(names).toEqual(["/diagram-style-gallery/styles/crt.html"]);
  expect(sent[0].get("q")).toBe("?ref=newsletter");
  await clickWithoutLeaving(page.locator("footer a", { hasText: "GitHub" }));
  await expect.poll(names).toEqual(["/diagram-style-gallery/styles/crt.html", "github"]);
  await page.goto(`${SITE}en/templates.html`);
  await expect.poll(names).toHaveLength(3);
  expect(sent[2].get("r")).toBe("");
  for (const query of sent) expect(query.toString()).not.toContain("secret");
});

test("copies of the site and browsers that opted out are not counted", async ({ page, baseURL }) => {
  const { names } = await online(page, String(baseURL));
  await page.goto("./styles/crt.html");
  await page.addInitScript(() => { window.alert = (text) => { window.told = String(text); }; });
  await page.goto(`${SITE}styles/crt.html#toggle-goatcounter`);
  await expect.poll(() => page.evaluate(() => window.told)).toContain("no longer counted");
  await page.goto(`${SITE}styles/swiss.html`);
  await expect(page.locator("h1")).toBeVisible();
  expect(names()).toEqual([]);
  await page.goto(`${SITE}styles/crt.html#toggle-goatcounter`);
  await expect.poll(names).toEqual(["/diagram-style-gallery/styles/crt.html"]);
});

test("the star is asked for once, after the first picture", async ({ page }) => {
  await page.goto("./#composer");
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

test("copying the link to a diagram asks for the star, too", async ({ page }) => {
  await page.goto("./#composer");
  await source(page).fill("報名\n付款");
  await expect(boxes(page)).toHaveCount(2);
  await copiedBy(page, () => page.click("#btnCompShare"));
  await expect(page.locator("#starAsk")).toBeVisible();
});

test("everything works when a blocker removes the counting", async ({ page }) => {
  await page.route(/visits|goatcounter/, (route) => route.abort());
  await page.goto("./#composer");
  await source(page).fill("報名\n付款");
  await expect(boxes(page)).toHaveCount(2);
  expect((await downloadedBy(page, () => page.click("#btnCompPng"))).name).toBe("報名.png");
  await expect(page.locator("#starAsk")).toBeVisible();
});
