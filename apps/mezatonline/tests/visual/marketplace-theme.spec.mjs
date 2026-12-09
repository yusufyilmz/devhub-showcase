import { expect, test } from "@playwright/test";

const palettes = [
  ["indigo", "Royal Indigo + Gold", "#6336dd", "#b09af7"],
  ["emerald", "Emerald + Champagne Gold", "#186e55", "#80c9a3"],
  ["burgundy", "Burgundy", "#994060", "#f09ab4"],
  ["graphite", "Graphite", "#465666", "#a5b9cd"],
  ["copper", "Copper", "#a04c29", "#ec9f74"],
  ["aurora", "Aurora", "#3e55ee", "#99adff"],
  ["studio", "Studio", "#049ee2", "#17c0fd"],
  ["cyan", "Cyan", "#049ee2", "#045b9c"],
];

test("all palettes apply their theme tokens and persist on reload", async ({ page }, testInfo) => {
  await page.goto("/en");
  const theme = page.getByRole("button", { exact: true, name: "Theme" });
  const chooser = page.getByRole("dialog", { name: "Theme customizer" });
  const root = page.locator("html");

  for (const [id, name, light, dark] of palettes) {
    await theme.click();
    const swatch = chooser.getByRole("button", { exact: true, name });
    await swatch.click();
    await expect(swatch).toHaveAttribute("aria-pressed", "true");
    await expect(root).toHaveAttribute("data-brand", id);

    const primary = await root.evaluate((html) =>
      getComputedStyle(html).getPropertyValue("--primary").trim(),
    );
    expect(primary).toBe(testInfo.project.use.colorScheme === "dark" ? dark : light);

    await page.keyboard.press("Escape");
    await expect(theme).toBeFocused();
    await page.screenshot({
      animations: "disabled",
      fullPage: true,
      path: testInfo.outputPath(`${id}.png`),
    });
  }

  await page.reload();
  await expect(root).toHaveAttribute("data-brand", "studio");
});
