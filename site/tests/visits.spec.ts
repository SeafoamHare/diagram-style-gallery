import type { Locator, Page } from "playwright/test";
import { SITE, boxes, copiedBy, downloadedBy, expect, open, picture, source, starAsk, starLink, stored, test } from "./helpers";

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
  await expect(starAsk(page)).toBeVisible();
  await clickWithoutLeaving(starLink(page));
  await expect(starAsk(page)).toBeHidden();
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

test("the star is asked for with the picture, until it is answered or asked three times", async ({ page }) => {
  await page.goto("./#composer");
  await source(page).fill("報名\n付款");
  await expect(boxes(page)).toHaveCount(2);
  await expect(starAsk(page)).toBeHidden();
  await page.click("#btnCompCopyImage");
  await expect(starAsk(page)).toContainText("已複製圖片");
  await expect(starLink(page)).toHaveClass(/btn-accent/);
  await starAsk(page).getByRole("button", { name: "關閉" }).click();
  await expect(starAsk(page)).toBeHidden();
  for (const time of ["2", "3"]) {
    await page.reload();
    await source(page).fill("報名\n付款");
    await expect(boxes(page)).toHaveCount(2);
    await downloadedBy(page, () => page.click("#btnCompPng"));
    await expect(starAsk(page)).toContainText("已下載 報名.png");
    expect(await stored(page, "dsg_star_asked_v1")).toBe(time);
  }
  await page.reload();
  await downloadedBy(page, () => page.click("#btnCompPng"));
  await expect(page.locator("#toast")).toContainText("已下載");
  await expect(starAsk(page)).toBeHidden();
});

test("once the star or the share is chosen, the star is not asked for again", async ({ page }) => {
  await page.goto("./#composer");
  await source(page).fill("報名\n付款");
  await expect(boxes(page)).toHaveCount(2);
  await downloadedBy(page, () => page.click("#btnCompPng"));
  await copiedBy(page, () => starAsk(page).getByRole("button", { name: "分享這個網站" }).click());
  expect(await stored(page, "dsg_star_asked_v1")).toBe("answered");
  await page.reload();
  await downloadedBy(page, () => page.click("#btnCompPng"));
  await expect(page.locator("#toast")).toContainText("已下載");
  await expect(starAsk(page)).toBeHidden();
});

test("a style of one's own is offered to the gallery with the star", async ({ page }) => {
  await page.goto("./#composer/mine/braun");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await downloadedBy(page, () => page.click("#btnCompPng"));
  await starAsk(page).getByRole("button", { name: "投稿到圖鑑" }).click();
  await expect(page.locator("#submitDialog")).toBeVisible();
  expect(await stored(page, "dsg_star_asked_v1")).toBe("answered");
});

test("the star waits while the reminder to keep a style is showing", async ({ page }) => {
  await page.goto("./#composer/mine/braun");
  await page.click('#mainColor [data-main="#5b3fa8"]');
  await page.click("#moreMenu > summary");
  await page.click("#btnCompSave");
  await expect(page.locator("#toast.toast-offer.show")).toContainText("已存好");
  await page.click("#btnCompCopyImage");
  await expect(page.locator("#toast")).toContainText("已複製圖片");
  await expect(starLink(page)).toHaveCount(0);
  expect(await stored(page, "dsg_star_asked_v1")).toBe("");
});

test("copying the link to a diagram asks for the star, too", async ({ page }) => {
  await page.goto("./#composer");
  await source(page).fill("報名\n付款");
  await expect(boxes(page)).toHaveCount(2);
  await copiedBy(page, () => page.click("#btnCompShare"));
  await expect(starAsk(page)).toContainText("已複製 連結");
});

test("everything works when a blocker removes the counting", async ({ page }) => {
  await page.route(/visits|goatcounter/, (route) => route.abort());
  await page.goto("./#composer");
  await source(page).fill("報名\n付款");
  await expect(boxes(page)).toHaveCount(2);
  expect((await downloadedBy(page, () => page.click("#btnCompPng"))).name).toBe("報名.png");
  await expect(starAsk(page)).toBeVisible();
});
