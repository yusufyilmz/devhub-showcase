import { expect, test } from "@playwright/test";

test("five miniature sites link to their sample or matching starter", async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#examples");
  const examples = page.locator("#examples");
  await expect(examples.locator(".home-site")).toHaveCount(5);
  await expect(examples.getByRole("link")).toHaveCount(5);
  expect(
    await examples
      .getByRole("link")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href"))),
  ).toEqual([
    "/studio/sites/templates?starter=restaurant-menu",
    "/portfolios/examples/maya-chen",
    "/studio/sites/templates",
    "/studio/sites/templates?starter=showroom",
    "/studio/sites/templates?starter=service-event",
  ]);
  for (const image of await examples.locator("img").all())
    await expect
      .poll(() => image.evaluate((node) => (node as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  await examples.screenshot({ path: info.outputPath("homepage-websites.png") });
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(
    false,
  );
});

test("miniature sites follow the visitor's light and dark mode", async ({ page }) => {
  await page.goto("/#examples");
  const site = page.locator('#examples .home-site[data-site="restaurant"]');
  const light = await site.evaluate((node) => getComputedStyle(node).backgroundColor);
  await page.getByRole("button", { name: "Appearance controls" }).hover();
  const mode = await page.locator("html").getAttribute("data-theme");
  await page
    .getByRole("button", { name: `Switch to ${mode === "dark" ? "light" : "dark"} theme` })
    .click();
  await expect
    .poll(() => site.evaluate((node) => getComputedStyle(node).backgroundColor))
    .not.toBe(light);
});
