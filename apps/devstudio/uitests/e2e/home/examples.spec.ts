import { expect, test } from "@playwright/test";

test("five miniature sites link to their sample or matching starter", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#examples");
  const examples = page.locator("#examples");
  await expect(examples.locator('[data-slot="site-mockup"]')).toHaveCount(5);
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
  // Visit every slide so the browser requests artwork outside the initial viewport.
  for (const dot of await examples.getByRole("button", { name: /^Show example/ }).all()) {
    await dot.click();
    await expect(dot).toHaveAttribute("aria-current", "true");
  }
  for (const image of await examples.locator("img").all()) {
    // The compact layout hides split-screen artwork, so the browser skips its lazy load.
    if (!(await image.isVisible())) {
      const url = await image.evaluate((node) => (node as HTMLImageElement).src);
      await expect(await page.request.get(url)).toBeOK();
      continue;
    }
    await expect
      .poll(() => image.evaluate((node) => (node as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(
    false,
  );
});

test("miniature sites follow the visitor's light and dark mode", async ({ page }) => {
  await page.goto("/#examples");
  const site = page.locator('#examples [data-slot="site-mockup"][data-site="restaurant"]');
  const light = await site.evaluate((node) => getComputedStyle(node).backgroundColor);
  await page.getByRole("button", { name: "Appearance controls" }).hover();
  const mode = await page.locator("html").getAttribute("data-mode");
  await page
    .getByRole("button", { name: `Switch to ${mode === "dark" ? "light" : "dark"} theme` })
    .click();
  await expect
    .poll(() => site.evaluate((node) => getComputedStyle(node).backgroundColor))
    .not.toBe(light);
});
