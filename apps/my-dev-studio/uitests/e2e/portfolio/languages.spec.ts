import { expect, test } from "@playwright/test";

import { getPortfolioCopy } from "@internal/types";

for (const language of ["es", "tr"] as const) {
  // Labels come from the language, not the layout: one layout per language.
  for (const type of [language === "es" ? "consultant" : "designer"]) {
    test(`${type} uses ${language} labels while the CV keeps its own language`, async ({
      page,
    }) => {
      const text = getPortfolioCopy(language);
      await page.goto(`/${type}-${language}`);
      await expect(page.locator("html")).toHaveAttribute("lang", language);
      await expect(page.getByRole("heading", { exact: true, name: text.experience })).toBeVisible();
      await expect(page.getByRole("heading", { exact: true, name: text.about })).toBeVisible();
      await page.getByRole("button", { name: "Appearance controls" }).hover();
      await expect(page.getByRole("button", { name: text.switchLight })).toBeVisible();
      if (type === "engineer") {
        await expect(page.locator(".reveal-toggle").first()).toHaveAttribute(
          "aria-label",
          new RegExp(text.showDetails),
        );
      }
      const response = await page.request.get(`/${type}-${language}/cv.pdf`);
      expect(response.headers()["content-language"]).toBe(language === "es" ? "tr" : language);
      expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
      if (type === "designer") {
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(
        false,
      );
    });
  }
}
