import { expect } from "@playwright/test";

import { test } from "../../support/fixture-owners";

const editor = /\/studio\/sites\/[a-f0-9-]+\/pages\/[a-f0-9-]+$/;

test("create a split, reorder its samples and reopen both columns in the saved editor", async ({
  page,
  seedOwner,
}) => {
  await seedOwner("pageforge");
  const button = (name: string) => page.getByRole("button", { exact: true, name });
  await page.goto("/studio/sites/new");
  await page.getByRole("textbox", { name: "Page title" }).fill("Studio journal");
  await button("Split").press("Enter");
  await button("Choose sections").click();
  await button("Contact").click();
  await button("Hero").click();
  await button("Move Hero up").press("Enter");
  await button("Back to layout").click();
  await expect(button("Split")).toHaveAttribute("aria-pressed", "true");
  await button("Create page").click();
  await expect(page).toHaveURL(editor);
  const original = page.url();
  await page.reload();
  await button("Outline").click();
  await expect(button("Add to row 1, column 2")).toBeVisible();
  const placements = page
    .getByRole("complementary", { name: "Page layout" })
    .locator("[data-placement]");
  await expect(placements).toHaveCount(2);
  await expect(placements.first()).toContainText("Identity, type & digital design.");
  await expect(placements.last()).toContainText("Let’s work together.");

  const site = original.split("/pages/")[0];
  await page.goto(`${site}/pages/new`);
  await button("Cover").click();
  await page.getByRole("link", { name: "Cancel" }).click();
  await expect(page).toHaveURL(String(site));
  await page.goto(`${site}/pages/new`);
  await page.getByRole("textbox", { name: "Page title" }).fill("Work");
  await page.getByRole("textbox", { name: "Page path" }).fill("/journal-work");
  await button("Split").click();
  await button("Choose sections").click();
  await button("Skip for now").click();
  await button("Create page").click();
  await expect(page).toHaveURL(editor);
  expect(page.url()).not.toBe(original);
  await page.reload();
  await button("Outline").click();
  await expect(button("Add to row 1, column 2")).toBeVisible();
  await expect(placements).toHaveCount(0);
});

test("applying one starter to an existing site opens its saved page", async ({
  page,
  seedOwner,
}) => {
  await seedOwner("pageforge");
  await page.goto("/studio/sites/new");
  await page.getByRole("textbox", { name: "Page title" }).fill("Home");
  await page.getByRole("button", { name: "Create page" }).click();
  await expect(page).toHaveURL(editor);
  const home = page.url();
  const site = home.split("/pages/")[0];
  await page.goto(String(site));
  await page.getByRole("button", { exact: true, name: "Add" }).click();
  await page.getByText("Add a page from a template", { exact: true }).click();
  await page.getByRole("textbox", { name: "New page slug" }).fill("studio-start");
  await page.getByRole("button", { name: "Apply page template" }).click();
  await expect(page).toHaveURL(editor);
  expect(page.url()).not.toBe(home);
  expect(page.url()).toContain(`${site}/pages/`);
});
