import { expect, test } from "@playwright/test";

test("visitors can search and filter approved auctions", async ({ page }) => {
  await page.goto("/en?lot=clock");
  await page
    .getByRole("navigation", { name: "Auction breadcrumbs" })
    .getByRole("link", { name: "Browse auctions" })
    .click();
  await expect(page.getByRole("link", { name: "French mantel clock" })).toBeVisible();
  const filters = page.getByRole("search", { name: "Filters" });
  await filters.getByLabel("Search titles and descriptions").fill("mantel");
  const category = page.getByLabel("Category", { exact: true });
  const subcategory = page.getByLabel("Subcategory", { exact: true });
  await category.selectOption("antiques-and-collectibles");
  await page.getByLabel("Seller name").fill("Mezatonline");
  await page.getByLabel("Auction status").selectOption("open");
  await page.getByLabel("Sort by").selectOption("price_desc");
  await page.getByRole("button", { name: "Apply sort" }).click();
  await expect(page).toHaveURL(/sort=price_desc/);
  await expect(page.getByRole("link", { name: "French mantel clock" })).toBeVisible();

  await subcategory.selectOption("clocks-and-watches");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.getByRole("link", { name: "French mantel clock" })).toBeVisible();

  await category.selectOption("electronics");
  await expect(subcategory).toHaveValue("");
  await expect(subcategory.locator('option[value="clocks-and-watches"]')).toHaveCount(0);
  await subcategory.selectOption("phones");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.getByText("No published auctions match these filters.")).toBeVisible();

  await page.getByLabel("Maximum price (TL)").fill("invalid");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toHaveText(
    "Enter a valid maximum price in TL.",
  );
  await page.getByRole("link", { name: "Clear filters" }).click();
  await expect(filters.getByLabel("Search titles and descriptions")).toHaveValue("");
  await subcategory.selectOption("clocks-and-watches");
  await expect(category).toHaveValue("antiques-and-collectibles");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await page.getByRole("link", { name: "French mantel clock" }).click();
  await expect(page.getByRole("heading", { name: "French mantel clock" })).toBeVisible();
});
