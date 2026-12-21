import { type BrowserContext, expect, test } from "@playwright/test";

async function signIn(context: BrowserContext, id: string) {
  const expires_at = Math.floor(Date.now() / 1000) + 3600;
  const session = {
    access_token: `fixture.${Buffer.from(JSON.stringify({ exp: expires_at, sub: id })).toString("base64url")}.signature`,
    expires_at,
    expires_in: 3600,
    refresh_token: "fixture-refresh",
    token_type: "bearer",
    user: { email: "language-fixture@example.test", id },
  };
  await context.addCookies([
    {
      name: "sb-127-auth-token",
      sameSite: "Lax",
      url: "http://localhost:3100",
      value: `base64-${Buffer.from(JSON.stringify(session)).toString("base64url")}`,
    },
  ]);
}

test("Studio language changes keep the current route and survive reload and sign-in", async ({
  page,
  context,
}, info) => {
  const owner = `49494949-4949-4949-8949-49494949494${info.project.name.startsWith("mobile") ? "1" : "0"}`;
  await signIn(context, owner);
  await page.goto("/studio/sites/new?source=language-check#draft");
  const url = page.url();
  await page.getByRole("textbox", { exact: true, name: "Page title" }).fill("Fictional page");
  await page.getByRole("button", { name: "Switch interface language to Türkçe" }).click();
  await expect(page.getByRole("heading", { exact: true, name: "Sayfa oluştur" })).toBeVisible();
  await expect(page).toHaveURL(url);
  await expect(page.getByRole("textbox", { exact: true, name: "Sayfa başlığı" })).toHaveValue(
    "Fictional page",
  );
  await page.reload();
  await expect(page.getByRole("heading", { exact: true, name: "Sayfa oluştur" })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "tr");

  await context.clearCookies();
  await signIn(context, owner);
  await page.goto("/studio/account");
  await expect(page.getByRole("heading", { name: "Hesap ayarları" })).toBeVisible();
  const language = page
    .getByRole("main")
    .getByRole("combobox", { exact: true, name: "Arayüz dili" });
  await expect(language).toHaveText("Türkçe");
  await language.click();
  await page.getByRole("option", { exact: true, name: "English" }).click();
  await page.getByRole("button", { name: "Dili kaydet" }).click();
  await expect(page.getByRole("heading", { name: "Account settings" })).toBeVisible();
  await expect(page.getByRole("main").getByRole("status")).toContainText(
    "Interface language saved.",
  );
  await expect(page).toHaveURL(/\/studio\/account$/);

  await page.goto("/studio/sites/new");
  await page.getByRole("textbox", { exact: true, name: "Page title" }).fill("Fictional page");
  await page.getByRole("button", { exact: true, name: "Create page" }).click();
  await expect(page).toHaveURL(/\/studio\/sites\/[^/]+\/pages\/[^/]+$/);
  await page.getByRole("link", { name: "Return to original editor" }).click();
  const editor = page.url();
  await page.getByRole("combobox", { name: "Section type" }).click();
  await page.getByRole("option", { exact: true, name: "Hero" }).click();
  await page.getByRole("button", { name: "Add section" }).click();
  await page
    .getByRole("textbox", { exact: true, name: "Heading" })
    .fill("Unsaved fictional heading");
  await page.getByRole("button", { name: "Switch interface language to Türkçe" }).click();
  await expect(
    page.getByRole("button", { name: "Arayüz dilini English olarak değiştir" }),
  ).toBeVisible();
  await expect(page).toHaveURL(editor);
  await expect(page.getByRole("textbox", { exact: true, name: "Heading" })).toHaveValue(
    "Unsaved fictional heading",
  );
});

test("interface preferences leave Spanish portfolios and the independent CV unchanged", async ({
  page,
  context,
}) => {
  await context.addCookies([
    { name: "mydevstudio-locale", url: "http://localhost:3100", value: "tr" },
  ]);
  await page.goto("/engineer-es");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  const cv = await context.request.get("/engineer-es/cv.pdf");
  expect(cv.status()).toBe(200);
  expect(cv.headers()["content-type"]).toContain("application/pdf");
});
