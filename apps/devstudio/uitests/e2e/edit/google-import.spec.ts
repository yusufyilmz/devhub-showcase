import { readFile } from "node:fs/promises";

import type { Route } from "@playwright/test";

import { openEditor, selectEditorSection } from "../support/editor";
import { expect, test } from "../support/fixture-owners";

// Return an action-only Flight response so the real editor can review fictional Google data.
function respond(route: Route, result: object) {
  return route.fulfill({
    body: `0:${JSON.stringify({ a: { ok: true, ...result } })}\n`,
    contentType: "text/x-component",
  });
}

test("new owner chooses Google details, reviews fields and applies without saving", async ({
  page,
  seedOwner,
}) => {
  const { username } = await seedOwner("google");
  const { node: actions } = JSON.parse(
    await readFile(".next/server/server-reference-manifest.json", "utf8"),
  );
  // Exercise the consent/review UI with fictional Google transport. Real OAuth requires separate verification.
  await page.route("https://accounts.google.com/gsi/client", (route) =>
    route.fulfill({
      body: `window.google = { accounts: { oauth2: { initTokenClient: function(options) { return { requestAccessToken: function() { options.callback({ access_token: "fictional-google-token", scope: "email profile" }); } }; } } } };`,
      contentType: "text/javascript",
    }),
  );
  let saves = 0;
  await page.route(`**/${username}/edit*`, (route) => {
    const request = route.request();
    const id = request.headers()["next-action"];
    if (!id) return route.continue();
    switch (actions[id]?.exportedName) {
      case "googleProfileSetupAction":
        return respond(route, {
          clientId: "123-fixture.apps.googleusercontent.com",
          enabled: true,
        });
      case "importGoogleProfileAction":
        expect(request.postDataJSON()).toEqual([
          { categories: ["basic"], token: "fictional-google-token" },
        ]);
        return respond(route, {
          review: { notes: [], suggestions: [{ field: "name", value: "Alex Google Demo" }] },
        });
      case "saveProfileAction":
        saves++;
    }
    return route.continue();
  });
  await page.goto(`/${username}/edit`);
  await openEditor(page);
  await selectEditorSection(page, "Import Google");
  const read = page.getByRole("button", { name: "Read selected Google details" });
  await expect(read).toBeDisabled();
  await expect(page.getByLabel("Birthdate (optional)", { exact: true })).not.toBeChecked();
  await page
    .getByLabel("Let MyDevStudio read my selected Google profile details for review.")
    .check();
  await expect(read).toBeEnabled();
  await read.click();
  await expect(page.getByRole("heading", { name: "Review Google profile details" })).toBeVisible();
  const apply = page.getByRole("button", { name: "Apply selected Google details to draft" });
  await expect(apply).toBeDisabled();
  await page.getByLabel("Replace Full name").check();
  await apply.click();
  await selectEditorSection(page, "Profile");
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(
    "Alex Google Demo",
  );
  expect(saves).toBe(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(
    false,
  );
  // A fresh tab reads the saved profile without the first tab's unsaved edits.
  const saved = await page.context().newPage();
  await saved.goto(`/${username}/edit`);
  await openEditor(saved);
  await selectEditorSection(saved, "Profile");
  await expect(saved.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(
    "Google Import Owner",
  );
  await saved.close();
});
