import { expect, test } from "@playwright/test";

import { urls } from "@internal/config/urls";

import { openEditor, selectEditorSection } from "../support/editor";

test("owner edits field choices and opens revision history without autosave", async ({
  page,
  context,
}, info) => {
  const mobile = info.project.name.startsWith("mobile");
  const id = `67676767-6767-4767-8767-67676767676${mobile ? 1 : 0}`;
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

  let writes = 0;
  page.on("request", (request) => {
    if (request.method() === "PUT" && request.url().endsWith(urls.studio.profile())) writes++;
  });
  await page.goto(`/${mobile ? "mobile" : "desktop"}-assistant-tools/edit`);
  await openEditor(page);
  await selectEditorSection(page, "Field visibility");
  await page.getByRole("checkbox", { name: "Include email on website" }).uncheck();
  await expect(page.getByRole("checkbox", { name: "Include email on cv" })).toBeChecked();
  await page.getByRole("checkbox", { name: "Include phone on cv" }).uncheck();
  await selectEditorSection(page, "PDF");
  await expect(
    page.getByRole("checkbox", { exact: true, name: "Include phone" }),
  ).not.toBeChecked();
  await selectEditorSection(page, "Revision history");
  // Revision reads are server actions now; a route mock cannot stand in for them. Their behavior is
  // covered by services/profile-history/history.test.ts, and the restore flow needs a seeded fixture.
  expect(writes).toBe(0);
});
