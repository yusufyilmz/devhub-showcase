import { expect, test } from "@playwright/test";

import { chooseOption } from "./select-field.mjs";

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
  await chooseOption(category, "antiques-and-collectibles");
  await page.getByLabel("Seller name").fill("Mezatonline");
  await chooseOption(page.getByLabel("Auction status"), "open");
  await chooseOption(page.getByLabel("Sort by"), "price_desc");
  await page.getByRole("button", { name: "Apply sort" }).click();
  await expect(page).toHaveURL(/sort=price_desc/);
  await expect(page.getByRole("link", { name: "French mantel clock" })).toBeVisible();

  await chooseOption(subcategory, "clocks-and-watches");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.getByRole("link", { name: "French mantel clock" })).toBeVisible();

  await chooseOption(category, "electronics");
  await expect(subcategory).toHaveAttribute("value", "");
  await subcategory.click();
  await expect(page.getByRole("listbox")).toBeVisible();
  await expect(page.getByRole("listbox").locator('[data-value="clocks-and-watches"]')).toHaveCount(
    0,
  );
  await page.keyboard.press("Escape");
  await chooseOption(subcategory, "phones");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.getByText("No published auctions match these filters.")).toBeVisible();

  await page.getByLabel("Maximum price (TL)").fill("invalid");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toHaveText(
    "Enter a valid maximum price in TL.",
  );
  await page.getByRole("link", { name: "Clear filters" }).click();
  await expect(filters.getByLabel("Search titles and descriptions")).toHaveValue("");
  await chooseOption(subcategory, "clocks-and-watches");
  await expect(category).toHaveAttribute("value", "antiques-and-collectibles");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await page.getByRole("link", { name: "French mantel clock" }).click();
  await expect(page.getByRole("heading", { name: "French mantel clock" })).toBeVisible();
});
