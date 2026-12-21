import { expect, test } from "@playwright/test";

import { openEditor, selectEditorOption, selectEditorSection } from "../support/editor";
import { confirmPublication } from "../support/publication";

test("owner saves custom sections, reorders, duplicates and removes them, and visitors see the result", async ({
  page,
  context,
}, info) => {
  const device = info.project.name.startsWith("mobile") ? "mobile" : "desktop";
  const index = device === "mobile" ? 1 : 0;
  const id = `cdcdcdcd-cdcd-4dcd-8dcd-cdcdcdcdcdc${index}`;
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const token = [
    Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url"),
    Buffer.from(JSON.stringify({ aud: "authenticated", exp, sub: id })).toString("base64url"),
    Buffer.from("fixture-only-signature").toString("base64url"),
  ].join(".");
  const session = {
    access_token: token,
    expires_at: exp,
    expires_in: 3600,
    refresh_token: "fixture-refresh",
    token_type: "bearer",
    user: { email: "custom-owner@example.test", id },
  };
  await context.addCookies([
    {
      name: "sb-127-auth-token",
      sameSite: "Lax",
      url: "http://localhost:3100",
      value: `base64-${Buffer.from(JSON.stringify(session)).toString("base64url")}`,
    },
  ]);
  const editor = `/${device}-custom-owner/edit`;
  await page.goto(editor);
  await selectEditorSection(page, "Custom sections");
  await page.getByRole("button", { exact: true, name: "Add custom section" }).click();
  await page.getByRole("textbox", { exact: true, name: "Section name" }).fill("Community work");
  await selectEditorOption(page, "Section display", "accordion");
  await page.getByRole("button", { exact: true, name: "+ Add section items" }).click();
  await page.getByRole("textbox", { exact: true, name: "Item title" }).fill("Mentoring");
  await page
    .getByLabel("Item details")
    .fill("Helping new developers learn.\n\nA second paragraph.");
  await page.getByLabel("Item link").fill("https://example.com/mentoring");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    ),
  ).toBeLessThanOrEqual(0);
  const duplicate = page.getByRole("button", { exact: true, name: "Duplicate section" });
  if (device === "mobile") await duplicate.tap();
  else await duplicate.click();
  await selectEditorSection(page, "Section order");
  const handle = page.getByRole("button", {
    exact: true,
    name: "Reorder Community work copy",
  });
  await handle.focus();
  await handle.press("Home");
  await expect(
    page.getByRole("list", { name: "Portfolio section order" }).locator("li").first(),
  ).toContainText("Community work copy");
  await selectEditorSection(page, "Custom sections");
  page.once("dialog", (dialog) => dialog.accept());
  await page
    .getByRole("group", { exact: true, name: "Community work" })
    .getByRole("button", { exact: true, name: "Remove section" })
    .click();
  await page.getByRole("button", { exact: true, name: "Save changes" }).click();
  await confirmPublication(page);
  await expect(page.getByRole("status")).toContainText("Saved privately.");
  await expect(page.getByRole("button", { exact: true, name: "Save changes" })).toBeDisabled();
  await page.reload();
  await openEditor(page);
  await selectEditorSection(page, "Custom sections");
  await expect(page.getByRole("textbox", { exact: true, name: "Section name" })).toHaveValue(
    "Community work copy",
  );
  await context.clearCookies();
  await page.goto(`/${device}-custom-owner`);
  const firstSection = page.locator("#main-content section").filter({
    has: page.getByRole("heading", {
      exact: true,
      name: "Community work copy",
    }),
  });
  await expect(firstSection).toBeVisible();
  await firstSection.locator("summary").click();
  await expect(
    firstSection.getByText("Helping new developers learn.", { exact: true }),
  ).toBeVisible();
  await expect(firstSection.getByRole("link", { name: "Mentoring ↗" })).toHaveAttribute(
    "href",
    "https://example.com/mentoring",
  );
  expect(
    await page
      .locator("#main-content .portfolio-section h2, #main-content .folio-section h2")
      .first()
      .textContent(),
  ).toBe("Community work copy");
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
});
