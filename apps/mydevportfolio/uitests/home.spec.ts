import { expect, test } from "@playwright/test";

test.describe("Public portfolio examples", () => {
  test.use({ reducedMotion: "reduce" });

  test("opens a sample and its PDF before sign-in, then starts with the selected layout", async ({
    page,
  }) => {
    await page.goto("/?lang=en");
    const start = page.getByRole("link", { name: "Create your portfolio" });
    for (let i = 0; i < 10 && !(await start.evaluate((el) => el === document.activeElement)); i++) {
      await page.keyboard.press("Tab");
    }
    await expect(start).toBeFocused();
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("link", { name: "Download sample CV" }).click(),
    ]);
    expect(await download.failure()).toBeNull();
    expect(download.suggestedFilename()).toBe("Maya_Chen_CV.pdf");
    await page.getByRole("link", { name: "Open portfolio" }).click();
    await expect(page).toHaveURL(/\/examples\/maya-chen$/);
    await expect(page.getByRole("link", { name: "Use this layout" })).toHaveAttribute(
      "href",
      "/start?layout=designer&lang=en",
    );
    await page.getByRole("link", { name: "All examples" }).click();
    await page.getByRole("link", { exact: true, name: "Avery Morgan" }).click();
    await page.getByRole("link", { name: "Use this layout" }).click();
    await expect(page).toHaveURL(/\/login\?layout=engineer$/);
  });

  test("shows the same fictional work in both interface languages and all three themes", async ({
    page,
  }, info) => {
    await page.goto("/tr");
    for (const lang of ["tr", "en"]) {
      if (lang === "en") {
        await page.getByRole("button", { name: /Dili değiştir/ }).click();
        await page.getByRole("menuitemradio", { name: "English" }).click();
        await expect(page).toHaveURL(/\/\?lang=en$/);
      }
      const root = page.locator("html");
      await expect(root).toHaveAttribute("lang", lang);
      await expect(page.getByRole("link", { exact: true, name: "Maya Chen" })).toBeVisible();
      for (const [en, tr, mode, theme] of [
        ["Dark", "Koyu", "dark", "platform"],
        ["Light", "Açık", "light", "platform"],
        ["Paper", "Kâğıt", "light", "paper"],
      ] as const) {
        await page
          .getByRole("button", { name: lang === "tr" ? "Tema seç" : "Choose theme" })
          .click();
        await page.getByRole("menuitemradio", { name: lang === "tr" ? tr : en }).click();
        await expect(root).toHaveAttribute("data-mode", mode);
        await expect(root).toHaveAttribute("data-theme", theme);
        await expect(page.getByRole("menu")).toHaveCount(0);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        ).toBe(true);
        const name = `home-${lang}-${theme}-${mode}.png`;
        const path = info.outputPath(name);
        await page.screenshot({ animations: "disabled", fullPage: true, path });
        await info.attach(name, { contentType: "image/png", path });
      }
    }
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "paper");
    await page.getByRole("link", { name: "Create your portfolio" }).click();
    await expect(page).toHaveURL(/\/login$/);
  });
});
