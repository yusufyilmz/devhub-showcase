import { expect } from "@playwright/test";

import { test } from "../playwright/pilot-pages.mjs";

test("desktop guest can search, browse categories and use the skip link", async ({ page }) => {
  const hydrationErrors = [];
  page.on("pageerror", (error) => hydrationErrors.push(error.message));
  await page.goto("/en/auctions");

  const header = page.getByRole("banner");
  const main = page.getByRole("main");
  const footer = page.getByRole("contentinfo");
  await expect(header).toHaveCount(1);
  await expect(main).toHaveCount(1);
  await expect(footer).toHaveCount(1);
  await expect(header.getByRole("link", { name: "Browse auctions" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(header.getByRole("link", { name: "Sign in" })).toBeVisible();
  await expect(header.getByRole("link", { name: "Sell an item" })).toHaveCount(0);

  await page.keyboard.press("Tab");
  await expect(header.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(main).toBeFocused();

  const field = header.getByRole("searchbox", { name: "Search titles and descriptions" });
  await field.fill("mantel clock");
  await field.press("Enter");
  await expect(page).toHaveURL(/\/en\/auctions\?q=mantel\+clock$/);

  await header.getByRole("link", { name: "Electronics" }).click();
  await expect(page).toHaveURL(/\/en\/auctions\?category=electronics$/);
  expect(hydrationErrors).toEqual([]);
});

test("mobile menu restores keyboard focus and preserves locale filters", async ({ page }) => {
  await page.setViewportSize({ height: 800, width: 320 });
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page.goto("/en/auctions?category=electronics&page=2");

  const menu = page.getByRole("button", { name: "Open navigation" });
  await menu.press("Enter");
  const popup = page.getByRole("menu");
  await expect(popup.getByRole("menuitem", { name: "Electronics" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(popup).toHaveCSS("animation-name", "none");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();

  await menu.press("Enter");
  await popup.getByRole("menuitem", { name: "Turkish" }).click();
  await expect(page).toHaveURL(/\/tr\/auctions\?category=electronics&page=2$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "tr");
  await expect(
    page.getByRole("contentinfo").getByRole("navigation", { name: "Alt bilgi menüsü" }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("the footer follows long content and reaches the viewport bottom on short pages", async ({
  page,
}) => {
  await page.setViewportSize({ height: 1600, width: 1280 });
  await page.goto("/en/auctions?q=mt078-unmatched-layout-search");
  const footer = page.getByRole("contentinfo");
  const main = page.getByRole("main");
  const shortFooter = await footer.boundingBox();
  expect(shortFooter.y + shortFooter.height).toBeCloseTo(1600, 0);

  await page.setViewportSize({ height: 768, width: 320 });
  await page.goto("/en/listing-policy");
  expect((await footer.boundingBox()).y).toBeGreaterThan(768);
  const contentEnd = await main.boundingBox();
  const guide = await page.getByRole("complementary", { name: "Auction guide" }).boundingBox();
  expect(guide.y).toBeGreaterThanOrEqual(contentEnd.y + contentEnd.height);
  expect((await footer.boundingBox()).y).toBeCloseTo(guide.y + guide.height, 0);
});

test("member can open their account, manage items and sign out", async ({ buyerPage }) => {
  await buyerPage.goto("/en/auctions");
  const header = buyerPage.getByRole("banner");
  await expect(header.getByRole("link", { name: "Sell an item" })).toHaveAttribute(
    "href",
    "/en/account/items",
  );
  const account = header.getByRole("button", { name: "My account" });
  await account.click();
  const menu = buyerPage.getByRole("menu", { name: "My account" });
  await expect(menu.getByRole("menuitem", { name: "Saved auctions" })).toHaveAttribute(
    "href",
    "/en/profile#saved-auctions",
  );
  await expect(menu.getByRole("menuitem", { name: /review/i })).toHaveCount(0);
  await buyerPage.keyboard.press("Escape");
  await expect(account).toBeFocused();
  await account.click();
  await menu.getByRole("menuitem", { name: "Sign out" }).click();
  await expect(header.getByRole("link", { name: "Sign in" })).toBeVisible();
});

test("staff see authorized review links and a compact admin shell", async ({ sellerStaffPage }) => {
  await sellerStaffPage.goto("/en");
  await sellerStaffPage.getByRole("button", { name: "My account" }).click();
  const account = sellerStaffPage.getByRole("menu", { name: "My account" });
  await expect(account.getByRole("menuitem", { name: "Auction submission review" })).toBeVisible();
  await account.getByRole("menuitem", { exact: true, name: "Seller review" }).click();
  await expect(sellerStaffPage).toHaveURL(/\/en\/admin\/seller-review$/);
  await expect(sellerStaffPage.getByRole("banner")).toHaveCount(1);
  await expect(sellerStaffPage.getByRole("main")).toHaveCount(1);
  await expect(sellerStaffPage.getByRole("contentinfo")).toHaveCount(0);
});
