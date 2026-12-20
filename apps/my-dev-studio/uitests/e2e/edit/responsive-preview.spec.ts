import { readFile } from "node:fs/promises";

import { portfolioTypes } from "@internal/types";

import { openEditor, selectEditorSection, showEditorPreview } from "../support/editor";
import { expect, fixtureServerUrl, readFixtureProfile, test } from "../support/fixture-owners";

test("private draft preview resizes, changes layouts and preserves unsaved edits", async ({
  page,
  context,
  seedOwner,
}) => {
  const owner = await seedOwner("preview");
  const editor = `/${owner.username}/edit`;
  const original = await readFixtureProfile(page.request, owner);
  const { node: actions } = JSON.parse(
    await readFile(".next/server/server-reference-manifest.json", "utf8"),
  );
  let saves = 0;
  page.on("request", (request) => {
    const id = request.headers()["next-action"];
    if (id && actions[id]?.exportedName === "saveProfileAction") saves++;
  });
  await page.goto(editor);
  await openEditor(page);
  const title = page.getByRole("textbox", { name: "Professional title" });
  await title.fill("Unsaved responsive portfolio");
  await showEditorPreview(page);
  const preview = page.frameLocator('iframe[title="Private draft preview"]');
  await expect(
    preview.getByRole("heading", { exact: true, level: 2, name: "Unsaved responsive portfolio" }),
  ).toBeVisible();
  await expect(preview.getByText("Confidential project", { exact: true })).toHaveCount(0);
  await expect(preview.locator("#experiences")).toHaveCount(0);
  for (const [label, width] of [
    ["Mobile", 375],
    ["Tablet", 768],
    ["Desktop", 1280],
  ] as const) {
    await page.getByRole("button", { exact: true, name: `${label} · ${width}px` }).click();
    await expect
      .poll(() =>
        preview.locator("html").evaluate((node) => node.ownerDocument.defaultView?.innerWidth),
      )
      .toBe(width);
    // The preview itself must fit its viewport. A wide desktop canvas can scroll inside the editor.
    await expect
      .poll(() =>
        preview
          .locator("html")
          .evaluate(
            (node) => node.scrollWidth <= (node.ownerDocument.defaultView?.innerWidth ?? 0),
          ),
      )
      .toBe(true);
    await openEditor(page);
    await expect(title).toHaveValue("Unsaved responsive portfolio");
    await showEditorPreview(page);
  }
  await selectEditorSection(page, "Section order");
  await page.getByRole("button", { exact: true, name: "Reorder Languages" }).press("Home");
  await showEditorPreview(page);
  await expect(preview.locator(".portfolio-section h2").first()).toHaveText("Languages");
  await selectEditorSection(page, "Layout");
  for (const type of portfolioTypes.filter((type) => type.id !== "engineer")) {
    await openEditor(page);
    const layout = page.getByRole("radio", { exact: true, name: type.name });
    await layout.press("Space");
    await expect(layout).toBeChecked();
    await showEditorPreview(page);
    await expect(preview.locator(`[data-portfolio-type="${type.id}"]`)).toBeVisible();
    await expect(
      preview.locator(".folio-intro").getByText("Unsaved responsive portfolio", { exact: true }),
    ).toBeVisible();
    for (const [label, width] of [
      ["Mobile", 375],
      ["Tablet", 768],
      ["Desktop", 1280],
    ] as const) {
      await page.getByRole("button", { exact: true, name: `${label} · ${width}px` }).click();
      await expect
        .poll(() =>
          preview
            .locator("html")
            .evaluate(
              (node) => node.scrollWidth <= (node.ownerDocument.defaultView?.innerWidth ?? 0),
            ),
        )
        .toBe(true);
    }
    await expect(preview.getByText("Confidential project", { exact: true })).toHaveCount(0);
  }
  await page.getByText("Preview your draft", { exact: true }).click();
  await page.getByText("Preview your draft", { exact: true }).click();
  await expect(preview.locator('[data-portfolio-type="creator"]')).toBeVisible();
  expect(saves).toBe(0);
  expect(await readFixtureProfile(page.request, owner)).toEqual(original);
  await page.getByRole("button", { exact: true, name: "Arrange sections" }).click();
  const arranged = preview.getByRole("list", { name: "Arrange portfolio sections" });
  const first = arranged.locator(":scope > [data-sortable-id]").first();
  await expect(first).toHaveAttribute("data-sortable-id", "languages");
  await arranged.getByRole("button", { exact: true, name: "Reorder About" }).press("Home");
  await expect(first).toHaveAttribute("data-sortable-id", "about");
  await expect(preview.getByText("Confidential project", { exact: true })).toHaveCount(0);
  expect(saves).toBe(0);
  await page.getByRole("button", { name: "Save layout draft" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Saved privately." })).toBeVisible();
  const { document: saved, revision } = await readFixtureProfile(page.request, owner);
  expect(revision).toBe(original.revision + 1);
  expect(saved.title).toBe("Unsaved responsive portfolio");
  expect(saved.sectionSequence).toContain("experience");
  expect(saved.sectionSequence).toContain("projects");
  expect(saved.sectionSequence.indexOf("about")).toBeLessThan(
    saved.sectionSequence.indexOf("languages"),
  );
  expect(saves).toBe(1);
  await page.goto(`${editor}?view=arrange#portfolio-draft-preview`);
  await expect(arranged).toBeVisible();
  await expect(first).toHaveAttribute("data-sortable-id", "about");
  await context.clearCookies();
  expect((await page.request.get(`${editor}?view=arrange`, { maxRedirects: 0 })).status()).toBe(
    307,
  );
  expect((await page.request.get(`/${owner.username}`)).status()).toBe(404);
  const guest = await page.request.get(
    `${fixtureServerUrl}/rest/v1/portfolio_profiles?id=eq.${owner.profileId}`,
  );
  expect(guest.ok()).toBe(true);
  expect(await guest.json()).toBeNull();
});
