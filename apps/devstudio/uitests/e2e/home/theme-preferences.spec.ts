import { expect, type Locator, test } from "@playwright/test";

import { storage } from "@internal/runtime/storage";
import { themeStorage } from "@internal/runtime/theme";
import {
  appearanceOptions,
  effectOptions,
  themePreferenceAliases,
} from "@mystudio/ui/theme/appearance";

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
  const brand = dialog.getByRole("group", { name: "Brand palette" });
  const portfolio = dialog.getByRole("radiogroup", { name: "Portfolio preset" });
  const pickers: Record<string, Locator> = {
    brand: brand.getByRole("radio"),
    companion: dialog.getByRole("group", { name: "Companion" }).getByRole("radio"),
    "portfolio-theme": portfolio.getByRole("radio"),
    theme: dialog.getByRole("group", { name: "Interface theme" }).getByRole("button"),
  };
  for (const [key, values] of Object.entries(appearanceOptions)) {
    if (key === "accent" || key === "mode" || Object.hasOwn(effectOptions, key)) continue;
    // Legacy aliases are accepted when reading saved preferences but aren't separate choices.
    const options = values.filter(
      (value) => !Object.hasOwn(themePreferenceAliases[key] ?? {}, value),
    );
    const controls = pickers[key] ?? dialog.locator(`[data-options="${key}"] button`);
    await expect(controls).toHaveCount(options.length + 1);
  }
  await dialog.getByRole("button", { name: "Interface theme: Studio" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "studio");
  await brand.getByText("Pink", { exact: true }).click();
  await expect(brand.getByRole("radio", { name: "Pink" })).toBeChecked();
  await expect(page.locator("html")).toHaveAttribute("data-accent", "pink");
  await expect(page.locator("html")).toHaveAttribute("data-brand", "pink");
  await portfolio.getByText("Gloom", { exact: true }).click();
  await expect(portfolio.getByRole("radio", { name: "Gloom" })).toBeChecked();
  await expect(page.locator("html")).toHaveAttribute("data-portfolio-theme", "gloom");
  await dialog.getByRole("button", { exact: true, name: "Border: Thick" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-border", "thick");
  await dialog.getByRole("button", { exact: true, name: "Border: Page default" }).click();
  await dialog.getByRole("button", { exact: true, name: "Spacing: Spacious" }).click();
  await dialog.getByRole("button", { exact: true, name: "Corners: Pill" }).click();
  await dialog.getByRole("button", { exact: true, name: "Font: Editorial Serif" }).click();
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
    dialog.getByRole("button", { exact: true, name: "Spacing: Spacious" }),
  ).toHaveAttribute("aria-pressed", "true");
  await dialog.getByRole("button", { exact: true, name: "Reset appearance" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-accent", "cyan");
  await expect(page.locator("html")).not.toHaveAttribute("data-portfolio-theme");
  await expect(page.locator("html")).not.toHaveAttribute("data-spacing");
});

test("resets saved interface themes to the page theme and follows the device mode", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const root = page.locator("html");
  const dialog = page.getByRole("dialog");
  const openSettings = async () => {
    await page.getByRole("button", { name: "Appearance controls" }).hover();
    await page.getByRole("button", { exact: true, name: "Theme settings" }).click();
  };
  await openSettings();
  await dialog.getByRole("button", { name: "Mode: dark" }).click();
  for (const [label, key] of [
    ["Winter", "winter"],
    ["Royal Indigo", "royal-indigo"],
  ] as const) {
    await dialog.getByRole("button", { exact: true, name: `Interface theme: ${label}` }).click();
    await expect(root).toHaveAttribute("data-theme", key);
    await page.reload();
    await expect(root).toHaveAttribute("data-theme", key);
    await openSettings();
  }
  await expect(root).toHaveAttribute("data-mode", "dark");
  await dialog.getByRole("button", { exact: true, name: "Reset appearance" }).click();
  const system = dialog.getByRole("button", { name: "Mode: system" });
  const inherited = dialog.getByRole("button", { name: "Interface theme: Page default" });
  await expect(system).toHaveAttribute("aria-pressed", "true");
  await expect(inherited).toHaveAttribute("aria-pressed", "true");
  await expect(root).toHaveAttribute("data-mode", "light");
  await expect(root).toHaveAttribute("data-theme", "platform");
  await page.reload();
  await expect(root).toHaveAttribute("data-mode", "light");
  await expect(root).toHaveAttribute("data-theme", "platform");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(root).toHaveAttribute("data-mode", "dark");
  await openSettings();
  await expect(system).toHaveAttribute("aria-pressed", "true");
  await expect(inherited).toHaveAttribute("aria-pressed", "true");
});

for (const mode of ["light", "dark"]) {
  test(`portfolio swatches match their applied accent in ${mode} mode`, async ({ page }) => {
    await page.goto("/portfolios/examples/maya-chen");
    await page.getByRole("button", { name: "Appearance controls" }).click();
    await page.getByRole("button", { exact: true, name: "Theme settings" }).click();

    const root = page.locator("html");
    const dialog = page.getByRole("dialog");
    const brand = dialog.getByRole("group", { name: "Brand palette" });
    const palettes = appearanceOptions.brand;
    await dialog.getByRole("button", { name: `Mode: ${mode}` }).click();
    await expect(root).toHaveAttribute("data-mode", mode);
    const colors = new Set<string>();
    for (const palette of palettes) {
      const choice = brand.getByRole("radio", { name: palette });
      const swatch = brand.locator(`[data-brand="${palette}"]`);
      await expect(swatch).toHaveAttribute("data-mode", mode);
      const color = await swatch.evaluate((node) => getComputedStyle(node).backgroundColor);
      expect(color).not.toBe("rgba(0, 0, 0, 0)");
      colors.add(color);
      await swatch.click();
      await expect(choice).toBeChecked();
      await expect(root).toHaveAttribute("data-accent", palette);
      await expect(root).toHaveAttribute("data-portfolio-theme", "paper");
      // Resolve the page's actual accent as a browser color, independently of the picker.
      await expect
        .poll(() =>
          page.evaluate(() => {
            const probe = document.createElement("span");
            probe.style.backgroundColor = "var(--primary)";
            document.body.append(probe);
            const applied = getComputedStyle(probe).backgroundColor;
            probe.remove();
            return applied;
          }),
        )
        .toBe(color);
      await expect(swatch).toHaveCSS("background-color", color);
    }
    expect(colors.size).toBe(palettes.length);
  });
}
