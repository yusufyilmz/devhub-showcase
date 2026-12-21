import type { Page } from "@playwright/test";

import { expect, type ProfileOwner, portfolioUrl, signInAs, test } from "../fixtures";

const name = (page: Page) => page.getByRole("textbox", { exact: true, name: "Full name" });
const button = (page: Page, label: string) =>
  page.getByRole("button", { exact: true, name: label });

async function openDraft(page: Page, owner: ProfileOwner) {
  await signInAs(page.context(), owner);
  await page.goto(`${portfolioUrl}/start`);
  await expect(page).toHaveURL(`${portfolioUrl}/${owner.username}/edit`);
  await expect(name(page)).toHaveValue("Alex Example");
  await expect(button(page, "Save changes")).toBeDisabled();
}

async function reloadDraft(page: Page) {
  page.once("dialog", (dialog) => dialog.accept());
  await page.reload();
}

test("a returning owner can preview both outputs and restore edits after reloading", async ({
  page,
  seedOwner,
}) => {
  const owner = await seedOwner("publication", {
    document: { name: "Alex Example", portfolioType: "designer" },
  });
  await openDraft(page, owner);
  await name(page).fill("Alex Draft");
  await expect(button(page, "Save changes")).toBeEnabled();
  await button(page, "Preview").click();
  const preview = page.getByRole("complementary", { name: "Draft preview" });
  const website = preview.getByTitle("Private draft preview");
  const heading = website.contentFrame().getByRole("heading", { level: 1, name: "Alex Draft" });
  await expect(heading).toBeVisible();
  await button(page, "CV").click();
  await expect(website).toBeHidden();
  const cv = preview.getByRole("article", { name: "CV content preview" });
  await expect(cv.getByRole("heading", { name: "Alex Draft" })).toBeVisible();
  await expect(preview.getByRole("link", { name: "Download saved PDF" })).toHaveCount(0);
  await button(page, "Website").click();
  await expect(heading).toBeVisible();
  await expect(cv).toBeHidden();
  await button(page, "Edit").click();
  await expect(name(page)).toHaveValue("Alex Draft");
  await reloadDraft(page);
  await expect(button(page, "Restore recovered draft")).toBeEnabled();
  await expect(name(page)).toHaveValue("Alex Example");
  await button(page, "Restore recovered draft").click();
  await expect(name(page)).toHaveValue("Alex Draft");
  await button(page, "Save changes").click();
  await expect(page.getByText(/Saved privately.*Revision 2/)).toBeVisible();
  await page.reload();
  await expect(name(page)).toHaveValue("Alex Draft");
  await expect(page.getByRole("region", { name: "Draft recovery" })).toHaveCount(0);
});

test("an older session can review its local work without overwriting a newer save", async ({
  browser,
  page,
  seedOwner,
}, info) => {
  const owner = await seedOwner("publication", { document: { name: "Alex Example" } });
  await openDraft(page, owner);
  await name(page).fill("Alex Local");
  const save = button(page, "Save changes");
  await expect(save).toBeEnabled();

  // Isolate BroadcastChannel so the stale save reaches the server's revision guard.
  const other = await browser.newContext();
  try {
    const current = await other.newPage();
    await openDraft(current, owner);
    await name(current).fill("Alex Current");
    await button(current, "Save changes").click();
    await expect(current.getByText(/Saved privately.*Revision 2/)).toBeVisible();
  } finally {
    await other.close();
  }

  await save.click();
  await expect(page.getByText(/This profile changed in another tab/)).toBeVisible();
  await expect(name(page)).toHaveValue("Alex Local");
  await expect(save).toBeDisabled();
  const recovery = page.getByRole("region", { name: "Draft recovery" });
  await expect(recovery.getByRole("alert")).toContainText("A newer saved revision exists");
  await expect(recovery.getByText("Recovery saved in this tab")).toBeVisible();
  await recovery.screenshot({ path: info.outputPath("draft-conflict.png") });

  await reloadDraft(page);
  await expect(name(page)).toHaveValue("Alex Current");
  await expect(button(page, "Restore recovered draft")).toBeDisabled();
  await recovery.getByText("Review recovered work").click();
  await expect(recovery.getByText(/Alex Local/)).toBeVisible();
  await button(page, "Discard recovery").click();
  await expect(recovery).toHaveCount(0);
  await expect(save).toBeDisabled();
  await expect(name(page)).toHaveValue("Alex Current");
});
