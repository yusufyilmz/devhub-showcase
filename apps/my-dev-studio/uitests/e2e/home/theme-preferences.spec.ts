import { expect, test } from "@playwright/test";

import { storage } from "@shared/config/storage";
import { themeOptions } from "@shared/config/theme";
import { themeStorage } from "@shared/runtime/storage";

test("keeps saved guest appearance across reloads and tabs", async ({ page }) => {
  await page.addInitScript(
    ({ name, version }) => {
      if (localStorage.getItem(name) !== null) return;
      localStorage.setItem(
        name,
        JSON.stringify({
          state: { activeMode: "light", themePreferences: { brand: "aqua", spacing: "spacious" } },
          version,
        }),
      );
    },
    { name: themeStorage.name, version: storage.version },
  );
  const root = page.locator("html");
  await page.goto("/");
  await expect(root).toHaveAttribute("data-mode", "light");
  await expect(root).toHaveAttribute("data-accent", "aqua");
  await expect(root).toHaveAttribute("data-spacing", "spacious");

  const otherPage = await page.context().newPage();
  await otherPage.goto("/");
  await expect(otherPage.locator("html")).toHaveAttribute("data-mode", "light");
  await page.bringToFront();
  // The portfolio exposes the appearance controls at both viewport sizes.
  await page.goto("/portfolios/examples/maya-chen");
  await page.getByRole("button", { name: "Appearance controls" }).click();
  await page.getByRole("button", { name: "Switch to dark theme" }).click();

  await expect(otherPage.locator("html")).toHaveAttribute("data-mode", "dark");
  await page.reload();
  await expect(root).toHaveAttribute("data-mode", "dark");
  await expect(root).toHaveAttribute("data-accent", "aqua");
  await expect(root).toHaveAttribute("data-spacing", "spacious");
});

test("appearance settings persist across reloads and mode changes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Appearance controls" }).hover();
  await page.getByRole("button", { exact: true, name: "Theme settings" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.locator("select, details")).toHaveCount(0);
  for (const [key, values] of Object.entries(themeOptions)) {
    if (key === "accent" || key === "mode") continue;
    await expect(dialog.locator(`[data-options="${key}"] button`)).toHaveCount(values.length + 1);
  }
  await dialog.getByRole("button", { name: "Interface theme: studio" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "studio");
  await page.getByRole("button", { exact: true, name: "Palette: pink" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-accent", "pink");
  await expect(page.locator("html")).toHaveAttribute("data-brand", "pink");
  await page.getByRole("button", { exact: true, name: "Theme: gloom" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-portfolio-theme", "gloom");
  await page.getByRole("button", { exact: true, name: "Border: thick" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-border", "thick");
  await page.getByRole("button", { exact: true, name: "Border: Page default" }).click();
  await page.getByRole("button", { exact: true, name: "Spacing: spacious" }).click();
  await page.getByRole("button", { exact: true, name: "Corners: pill" }).click();
  await page.getByRole("button", { exact: true, name: "Font: serif" }).click();
  await expect(page.locator("body")).toHaveCSS("font-family", /Georgia/);
  await expect(page.locator("html")).toHaveAttribute("data-spacing", "spacious");
  await expect(page.locator("html")).toHaveAttribute("data-accent", "pink");
  await expect
    .poll(() =>
      page.evaluate(() =>
        getComputedStyle(document.documentElement).getPropertyValue("--primary").trim(),
      ),
    )
    .not.toBe("");
  await page.keyboard.press("Escape");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-spacing", "spacious");
  await expect(page.locator("html")).toHaveAttribute("data-radius", "pill");
  const mode = await page.locator("html").getAttribute("data-mode");
  await page.getByRole("button", { name: "Appearance controls" }).hover();
  await page
    .getByRole("button", { name: `Switch to ${mode === "dark" ? "light" : "dark"} theme` })
    .click();
  await expect(page.locator("html")).toHaveAttribute("data-spacing", "spacious");
  await page.getByRole("button", { name: "Appearance controls" }).hover();
  await page.getByRole("button", { exact: true, name: "Theme settings" }).click();
  await expect(
    page.getByRole("button", { exact: true, name: "Spacing: spacious" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Reset appearance" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-accent", "cyan");
  await expect(page.locator("html")).not.toHaveAttribute("data-portfolio-theme");
});

test("portfolio swatches match their applied accent in light and dark", async ({ page }) => {
  await page.goto("/portfolios/examples/maya-chen");
  await page.getByRole("button", { name: "Appearance controls" }).click();
  await page.getByRole("button", { exact: true, name: "Theme settings" }).click();

  const root = page.locator("html");
  const dialog = page.getByRole("dialog");
  const palettes = themeOptions.brand;
  for (const mode of ["light", "dark"]) {
    await dialog.getByRole("button", { name: `Mode: ${mode}` }).click();
    await expect(root).toHaveAttribute("data-mode", mode);
    const colors = new Set<string>();
    for (const palette of palettes) {
      const choice = dialog.getByRole("button", { exact: true, name: `Palette: ${palette}` });
      const swatch = choice.locator('[data-kind="brand"]');
      const color = await swatch.evaluate((node) => getComputedStyle(node).backgroundColor);
      expect(color).not.toBe("rgba(0, 0, 0, 0)");
      colors.add(color);
      await choice.click();
      await expect(root).toHaveAttribute("data-accent", palette);
      await expect(root).toHaveAttribute("data-portfolio-theme", "paper");
      await expect(choice).toHaveCSS("border-top-color", color);
      await expect(swatch).toHaveCSS("background-color", color);
    }
    expect(colors.size).toBe(palettes.length);
  }
});
