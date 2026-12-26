import { expect, test } from "./helpers";

test("both languages open and lead to each other", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-Hant");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/diagram-style-gallery\/en\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("link", { name: "中文" }).click();
  await expect(page).toHaveURL(/\/diagram-style-gallery\/$/);
});
