import { expect, test } from "@playwright/test";

import { portfolioColor } from "../support/portfolio-color";

test("reveal controls stay readable on hover and activation pins the open card", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/studio-engineer");
  const toggle = page.locator("[data-reveal-toggle]").first();
  for (const mode of ["dark", "light"] as const) {
    if ((await page.locator("html").getAttribute("data-mode")) !== mode) {
      await page.getByRole("button", { name: "Appearance controls" }).hover();
      await page.getByRole("button", { name: `Switch to ${mode} theme` }).click();
    }
    await toggle.scrollIntoViewIfNeeded();
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await toggle.hover();
    await expect(toggle).toHaveCSS(
      "color",
      await portfolioColor(page, "data-portfolio-theme", "studio", `--portfolio-text-${mode}`),
    );
    const contrast = await toggle.evaluate((element) => {
      const style = getComputedStyle(element);
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Cannot measure reveal-control contrast");
      function luminance(color: string) {
        if (!context) throw new Error("Missing canvas context");
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = color;
        context.fillRect(0, 0, 1, 1);
        const channels = Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3);
        return channels.reduce((sum, channel, index) => {
          const value = channel / 255;
          const linear = value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
          return sum + linear * ([0.2126, 0.7152, 0.0722][index] ?? 0);
        }, 0);
      }
      const foreground = luminance(style.color);
      const background = luminance(style.backgroundColor);
      return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
    });
    expect(contrast).toBeGreaterThanOrEqual(4.5);
    await toggle.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  }
});

test("portfolio icon controls use matching foreground and surface colors in both themes", async ({
  page,
}, info) => {
  await page.goto("/yusufyilmz");
  for (const mode of ["dark", "light"] as const) {
    if ((await page.locator("html").getAttribute("data-mode")) !== mode) {
      await page.getByRole("button", { name: "Appearance controls" }).hover();
      await page.getByRole("button", { name: `Switch to ${mode} theme` }).click();
    }
    const theme = await page.locator("html").getAttribute("data-portfolio-theme");
    const color = (role: string) =>
      portfolioColor(
        page,
        "data-portfolio-theme",
        theme ?? "studio",
        `--portfolio-${role}-${mode}`,
      );
    const assistant = page.getByRole("link", { exact: true, name: "Portfolio assistant" });
    await expect(assistant).toBeVisible();
    await expect(assistant).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    const labels = ["Referral Chat", "Scroll to next section"];
    if (info.project.name.startsWith("mobile")) labels.push("Menu");
    for (const name of labels) {
      const control = page.getByRole("button", {
        exact: true,
        name,
      });
      await expect(control).toBeVisible();
      await expect(control).toHaveCSS("background-color", await color("surface"));
      await expect(control).toHaveCSS("color", await color("text"));
      await expect(control.locator("svg")).toHaveCSS("color", await color("text"));
    }
  }
  await page.getByRole("button", { exact: true, name: "Referral Chat" }).click();
  await expect(page.locator(".chat-panel")).toBeVisible();
  await page.getByRole("button", { exact: true, name: "Close chat" }).click();
});

test("mobile portfolio menu keeps the published section links", async ({ page }, info) => {
  // biome-ignore lint/suspicious/noSkippedTests: The menu is rendered at mobile widths.
  test.skip(!info.project.name.startsWith("mobile"), "Mobile menu only");
  await page.goto("/yusufyilmz");
  const menu = page.getByRole("button", { exact: true, name: "Menu" });
  await menu.click();
  const navigation = page.getByRole("menu", { name: "Menu" });
  await expect(navigation).toBeVisible();
  const about = navigation.getByRole("menuitem", { name: "About me" });
  await expect(about).toHaveAttribute("href", "#about-me");
  await about.click();
  await expect(page).toHaveURL(/\/yusufyilmz#about-me$/);
});

test("featured hero keeps its backdrop behind readable text and selected work", async ({
  page,
}) => {
  await page.goto("/yusufyilmz");
  const hero = page.locator("#summary");
  const copy = hero.locator(".hero-copy");
  const spotlight = hero.getByRole("complementary", { name: "Selected work" });

  await expect(hero.locator(".hero-featured-backdrop")).toHaveCSS("position", "absolute");
  await expect(copy.locator(".hero-intro")).toHaveCSS("letter-spacing", "normal");
  await expect(copy.getByRole("heading", { level: 1 })).toHaveCSS(
    "color",
    await spotlight.evaluate((element) => getComputedStyle(element).color),
  );
  const copyBox = await copy.boundingBox();
  const spotlightBox = await spotlight.boundingBox();
  if (!copyBox || !spotlightBox) throw new Error("The hero copy and selected work must be visible");
  if ((page.viewportSize()?.width ?? 0) >= 900) {
    expect(spotlightBox.x).toBeGreaterThanOrEqual(copyBox.x + copyBox.width);
    expect(spotlightBox.y).toBeLessThan(copyBox.y + copyBox.height);
  } else {
    expect(spotlightBox.y).toBeGreaterThanOrEqual(copyBox.y + copyBox.height);
  }
});
