import { expect } from "@playwright/test";

import { test, visitPilotPage } from "../playwright/pilot-pages.mjs";

const copy = {
  en: {
    businessName: "Registered business name",
    city: "City",
    email: "Email",
    password: "Password",
    pending: "Pending review",
    saved: "Profile saved.",
    saveProfile: "Save profile",
    sellerName: "Seller display name",
    sellerType: "Business",
    submitApplication: "Submit application",
  },
  tr: {
    businessName: "Ticari unvan",
    city: "Şehir",
    email: "E-posta",
    password: "Şifre",
    pending: "İnceleme bekliyor",
    saved: "Profil kaydedildi.",
    saveProfile: "Profili kaydet",
    sellerName: "Görünen satıcı adı",
    sellerType: "İşletme",
    submitApplication: "Başvuruyu gönder",
  },
};

for (const [locale, labels] of Object.entries(copy)) {
  for (const width of [320, 1280]) {
    test.describe(`${locale} at ${width}px`, () => {
      test.use({ viewport: { height: 850, width } });

      test("sign-in keeps the locale and auction return link", async ({ page }) => {
        await visitPilotPage(page, locale, "/sign-in?lot=clock");
        const main = page.getByRole("main");
        await expect(main.getByLabel(labels.email, { exact: true })).toBeVisible();
        await expect(main.getByLabel(labels.password, { exact: true })).toBeVisible();
        await expect(main.locator(`a[href="/${locale}?lot=clock"]`)).toBeVisible();
        await expect
          .poll(() => page.locator("html").evaluate((root) => root.scrollWidth - root.clientWidth))
          .toBe(0);
      });

      test("buyer can save a profile and review a submitted seller application", async ({
        buyerPage,
      }) => {
        await visitPilotPage(buyerPage, locale, "/profile?lot=clock");
        await buyerPage.getByLabel(labels.city, { exact: true }).fill("Ankara");
        await buyerPage.getByRole("button", { name: labels.saveProfile }).click();
        await expect(buyerPage.getByRole("status")).toHaveText(labels.saved);
        await buyerPage.reload();
        await expect(buyerPage.getByLabel(labels.city, { exact: true })).toHaveValue("Ankara");

        await visitPilotPage(buyerPage, locale, "/account/business-verification?lot=clock");
        await buyerPage.getByLabel(labels.sellerName, { exact: true }).fill("Pilot Market");
        await buyerPage.getByLabel(labels.businessName, { exact: true }).fill("Pilot Market Ltd");
        await buyerPage.getByLabel(labels.city, { exact: true }).fill("Istanbul");
        await buyerPage.getByRole("button", { name: labels.submitApplication }).click();
        const main = buyerPage.getByRole("main");
        await expect(main.getByText(labels.pending, { exact: true })).toBeVisible();
        await expect(main.getByText("Pilot Market", { exact: true })).toBeVisible();
        await expect(main.getByText(labels.sellerType, { exact: true })).toBeVisible();
        await expect(main.getByText("Istanbul", { exact: true })).toBeVisible();
        await expect
          .poll(() =>
            buyerPage.locator("html").evaluate((root) => root.scrollWidth - root.clientWidth),
          )
          .toBe(0);
      });
    });
  }
}
