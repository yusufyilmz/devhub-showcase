import { expect, test } from "@playwright/test";

test("signed-out visitors can read both policies from login and the homepage", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByText(/Google sign-in shares your name/)).toBeVisible();
  await page.getByRole("link", { exact: true, name: "Privacy Policy" }).click();
  await expect(page).toHaveURL("/auth/privacy");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacy Policy");
  await expect(
    page.getByRole("heading", { name: "Private drafts and published content" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "yilmazyu@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:yilmazyu@gmail.com",
  );
  await page.getByRole("link", { exact: true, name: "Terms of Service" }).click();
  await expect(page).toHaveURL("/auth/terms");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Terms of Service");
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Terms of Service");
  await page.goto("/");
  await expect(page.getByRole("link", { exact: true, name: "Privacy Policy" })).toHaveAttribute(
    "href",
    "/auth/privacy",
  );
  await expect(page.getByRole("link", { exact: true, name: "Terms of Service" })).toHaveAttribute(
    "href",
    "/auth/terms",
  );
});

test("public policies have platform metadata and crawl allowances", async ({ page, request }) => {
  for (const policy of ["privacy", "terms"]) {
    const response = await page.goto(`/auth/${policy}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `http://localhost:3100/auth/${policy}`,
    );
    const structured = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}",
    );
    const types = structured["@graph"].map((node: { "@type": string }) => node["@type"]);
    expect(types).toContain("WebSite");
    expect(types).not.toContain("Person");
  }
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Allow: /auth/privacy$");
  expect(robots).toContain("Allow: /auth/terms$");
  expect(robots).toContain("Disallow: /auth/");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("http://localhost:3100/auth/privacy");
  expect(sitemap).toContain("http://localhost:3100/auth/terms");
});
