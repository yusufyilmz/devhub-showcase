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
  const artwork = visual.locator('[class*="mystudio.svg"]');
  await expect(artwork).toHaveAttribute("aria-hidden", "true");
  await expect(visual.locator(".login-preview-stage")).toHaveCount(0);
  await expect(page.getByLabel("Email", { exact: true })).toBeVisible();

  if ((page.viewportSize()?.width ?? 0) <= 760) {
    await expect(visual).toBeHidden();
    return;
  }
  await expect(artwork).toBeVisible();
  await expect(artwork).toHaveCSS("background-image", /mystudio\.svg/);

  // The animation runs in the SVG document, independently of the login form.
  await page.goto("/login/mystudio.svg");
  const cursor = page.locator(".select");
  await expect(cursor).toHaveCSS("animation-name", "select");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(cursor).toHaveCSS("animation-name", "none");
  await expect(cursor).toBeVisible();
});
