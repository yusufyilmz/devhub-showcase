import { expect } from "@playwright/test";

import {
  locales,
  privatePages,
  publicPages,
  test,
  visitPilotPage,
} from "../playwright/pilot-pages.mjs";

for (const locale of locales) {
  test.describe(locale, () => {
    for (const { name, path } of publicPages) {
      test(`visitor can open ${name}`, async ({ page }) => {
        await visitPilotPage(page, locale, path);
      });
    }

    test("the password icon has a localized keyboard action in high contrast", async ({ page }) => {
      const [show, hide] =
        locale === "tr" ? ["Şifreyi göster", "Şifreyi gizle"] : ["Show password", "Hide password"];
      await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
      await visitPilotPage(page, locale, "/sign-in");
      const password = page.locator('input[name="password"]');
      const toggle = page.getByRole("button", { exact: true, name: show });
      await password.focus();
      await page.keyboard.press("Tab");
      await expect(toggle).toBeFocused();
      await expect(toggle.locator("svg")).toHaveAttribute("aria-hidden", "true");
      await expect(toggle.locator("svg")).toHaveAttribute("focusable", "false");
      await page.keyboard.press("Space");
      await expect(password).toHaveAttribute("type", "text");
      await expect(page.getByRole("button", { exact: true, name: hide })).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(password).toHaveAttribute("type", "password");
    });

    test("verified seller and staff can open protected pages", async ({ sellerStaffPage }) => {
      for (const { name, path } of privatePages) {
        await test.step(name, () => visitPilotPage(sellerStaffPage, locale, path));
      }
    });

    test("visitor must sign in to open the profile", async ({ page }) => {
      await page.goto(`/${locale}/profile?lot=clock`);
      await expect(page).toHaveURL(new RegExp(`/${locale}/sign-in\\?lot=clock$`));
    });

    test("member can open listings and cannot open staff review", async ({ buyerPage }) => {
      await visitPilotPage(buyerPage, locale, "/account/items?lot=clock");
      for (const path of ["/admin/seller-review", "/admin/item-review"]) {
        const response = await buyerPage.goto(`/${locale}${path}`);
        expect(response?.status()).toBe(404);
      }
    });
  });
}

test("buyers can save an auction, follow the seller, and remove both from their profile", async ({
  buyerPage,
}) => {
  await visitPilotPage(buyerPage, "en", "/auctions/clock");
  const save = buyerPage.getByRole("button", { name: "Save auction" });
  const remove = buyerPage.getByRole("button", { name: "Remove saved auction" });
  const follow = buyerPage.getByRole("button", { exact: true, name: "Follow member" });
  const unfollow = buyerPage.getByRole("button", { name: "Unfollow member" });
  await save.click();
  await expect(remove).toBeVisible();
  await follow.click();
  await expect(unfollow).toBeVisible();

  await visitPilotPage(buyerPage, "en", "/profile?lot=clock");
  const activity = buyerPage.getByRole("region", { name: "Saved activity" });
  await expect(activity.getByRole("link", { name: "French mantel clock" })).toBeVisible();
  await expect(activity.getByRole("heading", { name: "Following" })).toBeVisible();
  await activity.getByRole("button", { name: "Remove saved auction" }).click();
  await expect(activity.getByText("You have no saved auctions.")).toBeVisible();
  await activity.getByRole("button", { name: "Unfollow member" }).click();
  await expect(activity.getByText("You are not following any members.")).toBeVisible();
});
