import { expect, test } from "@playwright/test";

import { urls } from "@internal/config/urls";
import { extractedCv } from "@internal/test/fixtures/cv-import-fixture";

import { openEditor, selectEditorSection } from "../support/editor";
import { test as fixtureTest } from "../support/fixture-owners";
import { confirmPublication } from "../support/publication";

const cvImportApi = urls.studio.cvImport();

test("owner reviews a CV, cancels safely, applies edits and explicitly saves before publishing", async ({
  page,
  context,
}, info) => {
  const index = info.project.name.startsWith("mobile") ? 1 : 0;
  const device = index ? "mobile" : "desktop";
  const userId = `69696969-6969-4969-8969-69696969696${index}`;
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const token = [
    "fixture",
    Buffer.from(JSON.stringify({ exp, sub: userId })).toString("base64url"),
    "signature",
  ].join(".");
  await context.addCookies([
    {
      name: "sb-127-auth-token",
      sameSite: "Lax",
      url: "http://localhost:3100",
      value: `base64-${Buffer.from(JSON.stringify({ access_token: token, expires_at: exp, expires_in: 3600, refresh_token: "fixture-refresh", token_type: "bearer", user: { email: "cv-owner@example.test", id: userId } })).toString("base64url")}`,
    },
  ]);
  let requests = 0;
  await page.route(`**${cvImportApi}`, async (route) => {
    if (route.request().method() === "GET") return route.fulfill({ json: { enabled: true } });
    requests++;
    if (requests === 1)
      return route.fulfill({
        json: { error: "CV processing is temporarily unavailable." },
        status: 503,
      });
    return route.fulfill({ json: extractedCv });
  });
  await page.goto(`/${device}-cv-importer/edit`);
  await openEditor(page);
  await page.getByRole("button", { name: "Continue to CV import" }).click();
  await page.getByLabel("Your CV file").setInputFiles({
    buffer: Buffer.from("%PDF-1.7\nFictional CV"),
    mimeType: "application/pdf",
    name: "sample.pdf",
  });
  await expect(page.getByRole("button", { name: "Process CV" })).toBeDisabled();
  await page.getByLabel("Send this CV to OpenAI").check();
  await page.getByRole("button", { name: "Process CV" }).click();
  await expect(page.locator(".cv-import-panel [role=alert]")).toContainText(
    "temporarily unavailable",
  );
  await page.getByRole("button", { name: "Process CV" }).click();
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(
    "Alex Rivera",
  );
  await page.getByRole("button", { name: "Cancel import" }).click();
  await page.getByRole("button", { name: "Skip for now" }).click();
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(
    "CV Import Owner",
  );
  await page.getByRole("button", { exact: true, name: "Back" }).click();
  await page.getByLabel("Your CV file").setInputFiles({
    buffer: Buffer.from("%PDF-1.7\nFictional CV"),
    mimeType: "application/pdf",
    name: "sample.pdf",
  });
  await page.getByLabel("Send this CV to OpenAI").check();
  await page.getByRole("button", { name: "Process CV" }).click();
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(
    "Alex Rivera",
  );
  await page.getByRole("textbox", { exact: true, name: "Full name" }).fill("Alex Reviewed");
  await page.getByLabel("Replace Projects", { exact: true }).uncheck();
  await page.getByRole("button", { name: "Apply reviewed details to draft" }).click();
  await expect(page.getByText("Applied to your draft.", { exact: false })).toBeVisible();
  expect((await page.request.get(`/${device}-cv-importer`)).status()).toBe(404);
  await page.getByRole("button", { name: "Continue to details" }).click();
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(
    "Alex Reviewed",
  );
  await page.getByRole("button", { name: "Review draft" }).click();
  await page.getByRole("button", { name: "Save private draft" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Saved privately." })).toContainText(
    "Saved privately.",
  );
  await page.reload();
  await openEditor(page);
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(
    "Alex Reviewed",
  );
  await selectEditorSection(page, "Publishing");
  await expect(page.getByText("Your saved draft is private until you publish it.")).toBeVisible();
  await confirmPublication(page);
  await context.clearCookies();
  expect(
    (
      await page.request.post(cvImportApi, {
        headers: { origin: "http://localhost:3100" },
      })
    ).status(),
  ).toBe(403);
  await page.goto(`/${device}-cv-importer`);
  await expect(page.getByRole("heading", { name: /Alex Reviewed/ }).first()).toBeVisible();
  await expect(page.getByText("Example Studio", { exact: true }).first()).toBeVisible();
  expect((await page.request.get(`/${device}-cv-importer/cv.pdf`)).status()).toBe(200);
});

fixtureTest("CV import consent has a visible unchecked boundary", async ({ page, seedOwner }) => {
  const owner = await seedOwner("cv-importer");
  await page.goto(`/${owner.username}/edit`);
  await openEditor(page);
  await page.getByRole("button", { name: "Continue to CV import" }).click();
  const consent = page.getByRole("checkbox", { name: /Send this CV to OpenAI/ });
  await expect(consent).toBeEnabled();
  await expect(consent).not.toBeChecked();
  const expectedBorder = await consent.evaluate((control) => {
    const sample = document.createElement("span");
    sample.style.color = "var(--muted-foreground)";
    control.append(sample);
    const color = getComputedStyle(sample).color;
    sample.remove();
    return color;
  });
  await expect(consent).toHaveCSS("border-top-color", expectedBorder);
  await expect(consent).toHaveCSS("border-top-width", "1px");
  await consent.check();
  await expect(consent).toBeChecked();
});
