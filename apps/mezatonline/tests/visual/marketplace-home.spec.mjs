import { expect, test } from "@playwright/test";

test("marketplace home hero works across viewports", async ({ page }) => {
  await page.goto("/en");
  const hero = page.getByRole("region", { name: "Rare finds. Real bids." });
  await expect(hero.getByRole("heading", { name: "Rare finds. Real bids." })).toBeVisible();
  await expect(hero.getByRole("link", { name: "Browse auctions" })).toBeVisible();
  await expect(hero.getByRole("link", { name: "Listing policy" })).toBeVisible();
  await expect(hero.locator('[data-slot="carousel"]')).toBeVisible();

  expect(await page.locator("html").evaluate((root) => root.scrollWidth <= root.clientWidth)).toBe(
    true,
  );
});

test("marketplace categories preselect the auction filter", async ({ page }) => {
  await page.goto("/en");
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
    await expect(page.getByLabel("Category", { exact: true })).toHaveAttribute("value", category);
    await page.goBack();
  }
  await categories.getByRole("link", { exact: true, name: "All Explore" }).click();
  await expect(page.getByLabel("Category", { exact: true })).toHaveAttribute("value", "");
});

test("Turkish auction search fits the viewport and returns focus", async ({ page }) => {
  await page.goto("/tr/auctions");
  await expect(page.locator("html")).toHaveAttribute("lang", "tr");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => innerWidth),
  );
  if ((page.viewportSize()?.width ?? 0) >= 1024) return;
  const trigger = page.getByRole("button", { exact: true, name: "Müzayede ara" });
  await trigger.click();
  const panel = page.getByRole("dialog", { name: "Müzayede ara" });
  await expect(panel).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(trigger).toBeFocused();
});
