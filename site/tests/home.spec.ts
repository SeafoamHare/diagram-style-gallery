import { expect, test } from "playwright/test";

test("both languages open and lead to each other", async ({ page }) => {
  const problems: string[] = [];
  page.on("pageerror", (e) => problems.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") problems.push(m.text()); });

  await page.goto("./");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-Hant");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/diagram-style-gallery\/en\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("link", { name: "中文" }).click();
  await expect(page).toHaveURL(/\/diagram-style-gallery\/$/);
  expect(problems).toEqual([]);
});
