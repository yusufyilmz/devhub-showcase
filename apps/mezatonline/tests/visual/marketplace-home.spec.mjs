import { expect, test } from "@playwright/test";

test("marketplace home hero and categories work across viewports", async ({ page }) => {
  await page.goto("/en");
  const hero = page.getByRole("region", { name: "Rare finds. Real bids." });
  await expect(hero.getByRole("heading", { name: "Rare finds. Real bids." })).toBeVisible();
  await expect(hero.getByRole("link", { name: "Browse auctions" })).toBeVisible();
  await expect(hero.getByRole("link", { name: "Listing policy" })).toBeVisible();
  await expect(hero.locator('[data-slot="carousel"]')).toBeVisible();

  expect(await page.locator("html").evaluate((root) => root.scrollWidth <= root.clientWidth)).toBe(
    true,
  );
  const categories = page.getByRole("navigation", { name: "Browse by category" });
  await expect(categories.getByRole("link")).toHaveCount(5);
  for (const category of [
    "antiques-and-collectibles",
    "clothing-and-accessories",
    "electronics",
    "home-and-living",
  ]) {
    const href = `/en/auctions?category=${category}`;
    await categories.locator(`a[href="${href}"]`).click();
    await expect(page.getByLabel("Category", { exact: true })).toHaveValue(category);
    await page.goBack();
  }
  await categories.getByRole("link", { exact: true, name: "All" }).click();
  await expect(page.getByLabel("Category", { exact: true })).toHaveValue("");
});
