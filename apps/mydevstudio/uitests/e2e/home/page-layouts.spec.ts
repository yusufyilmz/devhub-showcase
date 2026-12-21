import { expect, test } from "../support/fixture-owners";

test("Platform navigation, footer language and theme work across sizes", async ({ page }) => {
  await page.goto("/");
  const banner = page.getByRole("banner");
  await expect(page.getByRole("main")).toHaveId("home-content");
  await expect(banner.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/login");
  const menu = banner.getByRole("button", { name: "Open navigation" });
  if (await menu.isVisible()) await menu.click();
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  await expect(navigation.getByRole("link")).toHaveCount(6);
  await navigation.getByRole("link", { name: "Questions" }).click();
  await expect(page).toHaveURL(/#questions$/);
  await expect(page.getByRole("dialog", { name: "Main navigation" })).toHaveCount(0);
  const footer = page.getByRole("contentinfo");
  await footer.getByRole("button", { exact: true, name: "Light" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
  await footer.getByRole("button", { name: /Interface language/ }).click();
  await page.getByRole("menuitem", { name: "Türkçe" }).click();
  await expect(page).toHaveURL("/tr");
  await expect(page.locator("html")).toHaveAttribute("lang", "tr");
  await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
  await footer.locator('a[href="/auth/privacy"]').click();
  await expect(page.getByRole("main")).toHaveId("legal-content");
  await expect(banner.locator('a[data-slot="brand"]')).toHaveAttribute("href", "/tr");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Studio shows workspace controls and keeps the editor free of the footer", async ({
  page,
  seedOwner,
}) => {
  const { username } = await seedOwner("workspace");
  await page.goto("/studio/account");
  const banner = page.getByRole("banner");
  await expect(banner).toHaveAttribute("data-context", "studio");
  await expect(banner.getByRole("button", { name: "Profile menu" })).toBeVisible();
  await expect(page.getByRole("contentinfo").locator('a[href="/studio"]')).toBeVisible();
  await expect(page.getByRole("main")).toHaveId("admin-content");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.goto(`/${username}/edit`);
  await expect(banner).toHaveAttribute("data-context", "studio");
  await expect(banner.getByRole("button", { name: "Appearance controls" })).toBeVisible();
  await expect(page.getByRole("contentinfo")).toHaveCount(0);
});
