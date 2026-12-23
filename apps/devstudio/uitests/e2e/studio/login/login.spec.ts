import { expect, test } from "@playwright/test";

test("visitors reach login and cannot open an editor", async ({ page }) => {
  await page.goto("/");
  await page
    .locator(".hero-orbit-backdrop")
    .getByRole("link", { name: "Create your website" })
    .click();
  await expect(page).toHaveURL("/login?next=%2Fstudio%2Fsites%2Fnew");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Welcome to your");
  await expect(page.getByLabel("Email", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: /Google/ })).toBeVisible();
  await page.goto("/yusufyilmz/edit");
  await expect(page).toHaveURL("/login");
  await expect(page.getByLabel("Password", { exact: true })).toBeVisible();
});

test.describe("Turkish login", () => {
  test.use({ locale: "tr-TR" });

  test("the app supplies translated labels and callback errors", async ({ page }) => {
    await page.goto("/login?error=failed");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Portfolyo stüdyona");
    await expect(page.getByLabel("E-posta", { exact: true })).toBeVisible();
    await expect(page.getByRole("main").getByRole("alert")).toContainText(
      "Google ile giriş tamamlanamadı",
    );
    await page.getByRole("button", { name: "Şifreyi göster" }).click();
    await expect(page.getByLabel("Şifre", { exact: true })).toHaveAttribute("type", "text");
    await expect(page.getByRole("link", { name: "Gizlilik Politikası" })).toHaveAttribute(
      "href",
      "/auth/privacy",
    );
    await expect(page.getByRole("button", { name: "Stüdyoyu aç →" })).toBeVisible();
  });
});

test("the desktop login illustration animates on load and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/login");
  const visual = page.locator(".login-visual");
  const portfolio = visual.locator(".login-preview-portfolio");
  const cv = visual.locator(".login-preview-cv");
  await expect(visual.getByRole("button", { name: "Replay animation" })).toHaveCount(0);

  if ((page.viewportSize()?.width ?? 0) <= 760) {
    await expect(visual).toBeHidden();
  } else {
    await expect(portfolio).toBeVisible();
    await expect(cv).toBeVisible();
    await expect(portfolio).toHaveCSS("animation-name", "login-preview-portfolio");
    await expect(cv).toHaveCSS("animation-name", "login-preview-cv");
    await portfolio.evaluate((card) => Promise.all(card.getAnimations().map((a) => a.finished)));

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(portfolio).toHaveCSS("animation-name", "none");
    await expect(cv).toHaveCSS("animation-name", "none");
    await expect(cv).toBeVisible();
  }

  await expect(page.getByLabel("Email", { exact: true })).toBeVisible();
});
