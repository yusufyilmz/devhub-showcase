import { expect, test } from "@playwright/test";

import { urls } from "@internal/config/urls";

import { openDraftTools, openEditor, selectEditorOption } from "../support/editor";

test("guided setup recovers unsaved work and reconciles a newer save from another tab", async ({
  page,
  context,
}, info) => {
  const mobile = info.project.name.startsWith("mobile");
  const id = `65656565-6565-4565-8565-65656565656${mobile ? 1 : 0}`;
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const token = [
    "fixture",
    Buffer.from(JSON.stringify({ exp, sub: id })).toString("base64url"),
    "signature",
  ].join(".");
  await context.addCookies([
    {
      name: "sb-127-auth-token",
      sameSite: "Lax",
      url: "http://localhost:3100",
      value: `base64-${Buffer.from(JSON.stringify({ access_token: token, expires_at: exp, expires_in: 3600, refresh_token: "fixture-refresh", token_type: "bearer", user: { email: "owner@example.test", id } })).toString("base64url")}`,
    },
  ]);

  const ownerUrl = `/${mobile ? "mobile" : "desktop"}-workflow-owner/edit`;
  let saves = 0;
  page.on("request", (request) => {
    if (request.method() === "PUT" && request.url().endsWith(urls.studio.profile())) saves++;
  });
  page.on("dialog", (dialog) => dialog.accept());
  await page.route(`**${urls.studio.cvImport()}`, (route) => {
    if (route.request().method() === "GET") return route.fulfill({ json: { enabled: true } });
    return route.fulfill({ json: { error: "Import temporarily unavailable" }, status: 503 });
  });
  await page.goto(ownerUrl);
  await openEditor(page);
  await page.getByRole("radio", { name: /Designer/ }).check();
  await page.getByRole("button", { name: "Continue to CV import" }).click();
  await expect(page.getByRole("dialog", { name: "Import a CV" })).toBeVisible();
  await expect(page.getByText("Start from Google profile")).toHaveCount(0);
  await page.getByLabel("Your CV file").setInputFiles({
    buffer: Buffer.from("%PDF-1.7\nFictional CV"),
    mimeType: "application/pdf",
    name: "sample.pdf",
  });
  await page.getByLabel("Send this CV to OpenAI").check();
  await page.getByRole("button", { name: "Process CV" }).click();
  await expect(page.getByText("Import temporarily unavailable", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Skip for now" }).click();
  await expect(page.getByRole("dialog", { name: "Profile" })).toBeVisible();
  await page.getByRole("button", { name: "Help me write an introduction" }).click();
  await expect(page.locator("#ai-studio-message")).toHaveValue(
    /Help me write a short portfolio introduction/,
  );
  await page.getByRole("button", { name: "Hide AI help" }).click();
  await page.getByRole("textbox", { exact: true, name: "Full name" }).fill("Alex Designer");
  await page
    .getByRole("textbox", { exact: true, name: "Professional title" })
    .fill("Recovered designer draft");
  await page
    .getByRole("textbox", { name: "Short introduction (optional)" })
    .fill("A thoughtful introduction.");
  await page.getByRole("button", { exact: true, name: "Continue" }).click();
  const experience = page.getByRole("dialog", { name: "Work experience" });
  await expect(experience).toBeVisible();
  await experience.getByRole("button", { name: /Add experience/i }).click();
  await experience.getByLabel("Company", { exact: true }).fill("Fixture Studio");
  await experience.getByLabel("Company URL", { exact: true }).fill("https://example.com");
  await experience.getByLabel("Role", { exact: true }).fill("Product designer");
  await expect(experience.getByRole("region", { name: "Experience live preview" })).toBeVisible();
  await experience.getByRole("button", { exact: true, name: "Cards" }).click();
  const livePreview = experience.getByRole("region", { name: "Experience live preview" });
  await expect(livePreview.getByText("Product designer", { exact: true })).toBeVisible();
  await experience.getByLabel("Role", { exact: true }).fill("Lead designer");
  await expect(livePreview.getByText("Lead designer", { exact: true })).toBeVisible();
  const sectionPicker = experience.getByRole("group", { name: "Preview sections" });
  await sectionPicker.getByRole("button", { name: "Education" }).click();
  await expect(experience.getByRole("region", { name: "Education live preview" })).toBeVisible();
  await expect(experience.getByLabel("Role", { exact: true })).toHaveValue("Lead designer");
  await sectionPicker.getByRole("button", { name: "Experience" }).click();
  await expect(livePreview.getByText("Lead designer", { exact: true })).toBeVisible();
  await experience.getByRole("button", { exact: true, name: "Continue" }).click();
  await expect(page.getByRole("heading", { exact: true, name: "Projects" }).first()).toBeVisible();
  await expect(page.getByText("Recovery saved in this tab", { exact: true })).toBeVisible();
  await page.reload();
  await openEditor(page);
  await page.getByRole("button", { exact: true, name: "Restore recovered draft" }).click();
  await expect(page.getByRole("dialog", { name: "Projects" })).toBeVisible();
  for (const title of ["Skills", "Education", "Languages"]) {
    await page.getByRole("button", { exact: true, name: "Skip for now" }).click();
    await expect(page.getByRole("dialog", { exact: true, name: title })).toBeVisible();
  }
  const dialog = page.getByRole("dialog", { name: "Languages" });
  const bounds = await dialog.boundingBox();
  if (mobile) {
    expect(bounds?.width).toBeLessThanOrEqual(page.viewportSize()?.width ?? 0);
  } else {
    expect(bounds?.width).toBeGreaterThan(900);
  }
  await dialog.getByRole("button", { name: "Browse and add sections" }).click();
  await expect(page.getByRole("dialog", { name: "Custom sections" })).toBeVisible();
  await page.getByRole("searchbox", { name: "Find a section" }).fill("FAQ");
  await page.getByRole("button", { exact: true, name: "FAQ" }).click();
  await expect(page.getByRole("region", { name: "FAQ section example" })).toBeVisible();
  await page.getByRole("button", { name: "Questions on the left" }).press("Enter");
  await expect(page.locator('[data-section-layout="faq-reversed"]')).toBeVisible();
  await page.getByRole("button", { name: "Add to portfolio" }).click();
  await expect(page.getByRole("combobox", { exact: true, name: "Section type" })).toHaveText("FAQ");
  await expect(page.getByRole("combobox", { exact: true, name: "Block layout" })).toHaveText(
    "Questions on the left",
  );
  expect(saves).toBe(0);

  await selectEditorOption(page, "Section starter", "Heading");
  await page.getByRole("button", { exact: true, name: "Add custom section" }).click();
  await page.getByRole("textbox", { name: "Section name" }).fill("Featured work");
  await expect(page.getByRole("combobox", { exact: true, name: "Section display" })).toBeVisible();
  await page
    .getByRole("navigation", { name: "Custom sections in your draft" })
    .getByRole("button", { name: "Featured work" })
    .click();
  await expect(page.getByRole("combobox", { exact: true, name: "Section type" })).toHaveText(
    "Heading",
  );

  await page.getByRole("button", { name: "Review draft" }).click();
  await expect(page.getByRole("dialog", { name: "Review your draft" })).toBeVisible();
  await page.getByRole("button", { exact: true, name: "CV" }).click();
  await expect(page.getByRole("article", { name: "CV content preview" })).toContainText(
    "Recovered designer draft",
  );
  expect(saves).toBe(0);
  let failSave = true;
  await page.route(`**${urls.studio.profile()}`, (route) => {
    if (route.request().method() === "PUT" && failSave) {
      failSave = false;
      return route.fulfill({ json: { error: "Temporary save failure" }, status: 503 });
    }
    return route.continue();
  });
  await page.getByRole("button", { name: "Save private draft" }).click();
  await expect(page.getByText("Temporary save failure", { exact: true })).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Review your draft" })).toBeVisible();
  await page.getByRole("button", { name: "Save private draft" }).click();
  await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
  const saved = await page.request.get(urls.studio.profile());
  expect(saved.ok()).toBe(true);
  expect(await saved.json()).toMatchObject({
    profile: {
      customSections: expect.arrayContaining([
        expect.objectContaining({
          options: expect.objectContaining({ layout: "faq-reversed" }),
          sectionType: "faq",
        }),
      ]),
      experiences: expect.arrayContaining([expect.objectContaining({ position: "Lead designer" })]),
      sectionSettings: { experience: { renderer: "experience-cards" } },
    },
  });
  await openEditor(page);
  await page
    .getByRole("textbox", { exact: true, name: "Professional title" })
    .fill("Unsaved first tab text");
  await openDraftTools(page);
  await expect(page.getByText("Recovery saved in this tab", { exact: true })).toBeVisible();
  const other = await context.newPage();
  await other.goto(ownerUrl);
  await openEditor(other);
  await other
    .getByRole("textbox", { exact: true, name: "Professional title" })
    .fill("Newer saved revision");
  await other.getByRole("button", { exact: true, name: "Save changes" }).click();
  await expect(other.getByText("All changes saved", { exact: true })).toBeVisible();
  await expect(page.getByText(/A newer saved revision exists/)).toBeVisible();
  await expect(page.getByRole("button", { exact: true, name: "Save changes" })).toBeDisabled();
  await page.reload();
  await openEditor(page);
  await expect(
    page.getByRole("button", { exact: true, name: "Restore recovered draft" }),
  ).toBeDisabled();
  await page.getByRole("button", { exact: true, name: "Discard recovery" }).click();
  await expect(page.getByRole("textbox", { exact: true, name: "Professional title" })).toHaveValue(
    "Newer saved revision",
  );
  await other.close();
});
