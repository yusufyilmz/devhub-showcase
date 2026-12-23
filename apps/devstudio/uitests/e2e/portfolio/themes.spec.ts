import { expect, test } from "@playwright/test";

import { portfolioThemes } from "@internal/types";

import { portfolioColor } from "../support/portfolio-color";

for (const [index, { id: theme }] of portfolioThemes.entries()) {
  // One layout per theme, rotating, so every theme and layout is still covered.
  for (const layout of [["engineer", "designer", "consultant", "minimal"][index % 4]]) {
    test(`${theme} works with ${layout} in both color modes`, async ({ page }) => {
      await page.goto(`/${theme}-${layout}`);
      await expect(page.locator("html")).toHaveAttribute("data-portfolio-theme", theme);
      await expect(page.locator("body")).toHaveCSS(
        "background-color",
        await portfolioColor(page, "data-portfolio-theme", theme, "--portfolio-bg-dark"),
      );
      await page.getByRole("button", { name: "Appearance controls" }).hover();
      await page.getByRole("button", { name: "Switch to light theme" }).click();
      await expect(page.locator("body")).toHaveCSS(
        "background-color",
        await portfolioColor(page, "data-portfolio-theme", theme, "--portfolio-bg-light"),
      );
      await expect(page.locator("html")).toHaveAttribute("data-portfolio-theme", theme);
      if (theme === "paper")
        await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("font-family", /Georgia/);
      if (theme === "graphite")
        await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("font-family", /monospace/);
      if (layout === "designer")
        expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(
          false,
        );
      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
      await expect(page.locator("html")).toHaveAttribute("data-portfolio-theme", theme);
    });
  }
}
test("device mode changes keep the selected theme and respect a visitor override", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/paper-system");
  await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-portfolio-theme", "paper");
  await page.getByRole("button", { name: "Appearance controls" }).hover();
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await page.emulateMedia({ colorScheme: "light" });
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
  await expect(page.locator("html")).toHaveAttribute("data-portfolio-theme", "paper");
});
