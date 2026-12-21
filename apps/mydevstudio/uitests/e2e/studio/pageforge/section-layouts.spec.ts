import { randomUUID } from "node:crypto";

import { expect, test } from "../../support/fixture-owners";
import { allowFixturePages } from "../../support/pageforge-audience";

test("blank sections stay inside the owning page and reopen after saving", async ({
  page,
  seedOwner,
}) => {
  await seedOwner("pageforge");
  const button = (name: string) => page.getByRole("button", { exact: true, name });
  await page.goto("/studio/sites/new");
  await page.getByRole("textbox", { name: "Page title" }).fill("Studio hours");
  await button("Create page").click();
  await expect(page).toHaveURL(/\/pages\/[a-f0-9-]+$/);
  const owningPage = page.url();
  await button("Add").click();
  await button("Add blank section").press("Enter");
  await button("Add text block").click();
  const body = page.getByRole("textbox", { exact: true, name: "Body" });
  await body.fill("Open daily");
  await button("Duplicate block").click();
  await body.fill("Remove me");
  await button("Move block up").click();
  await page.getByText("Delete block", { exact: true }).click();
  await button("Done").click();
  await expect(page).toHaveURL(owningPage);
  await expect(button("Edit section")).toBeFocused();
  await button("Save design").click();
  await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
  await page.reload();
  await button("Edit section").press("Enter");
  await button("1 · Text").click();
  await expect(body).toHaveValue("Open daily");
  await button("Cancel").click();
  await expect(button("Edit section")).toBeFocused();
  await expect(page).toHaveURL(owningPage);
});

test("published search is local and checkout stays with the shop", async ({ page, seedOwner }) => {
  await seedOwner("pageforge");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const button = (name: string) => page.getByRole("button", { exact: true, name });
  const handle = `workshop-${randomUUID().slice(0, 8)}`;
  await page.goto("/studio/sites");
  await page.getByLabel("Site name").fill("Objects");
  await page.getByLabel("Site handle").fill(handle);
  await button("Create site").click();
  await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
  await button("Add").click();
  await page.getByText("Create a page with a custom URL").click();
  await page.getByRole("textbox", { name: "Page name" }).fill("Shop");
  await page.getByRole("textbox", { name: "Page slug" }).fill("shop");
  await button("Create page").click();
  await expect(page).toHaveURL(/\/pages\/[a-f0-9-]+$/);
  for (const name of ["Countdown hero", "Filtered shop grid", "Basket and payment"]) {
    await page
      .getByRole("group", { name: "Page tools" })
      .getByRole("button", { exact: true, name: "Catalog" })
      .click();
    await page.getByRole("searchbox", { name: "Find a section" }).fill(name);
    await button(name).click();
    await button(`Add ${name} section`).click();
    if (name === "Countdown hero")
      await page.getByRole("textbox", { exact: true, name: "Heading" }).fill("Summer launch");
    await button("Done").click();
  }
  await button("Save design").click();
  await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Summer launch" })).toBeVisible();
  await page.getByRole("link", { name: "Review & publish" }).click();
  await allowFixturePages(page);
  await button("Publish reviewed draft").click();
  await expect(page.getByRole("main").getByRole("status")).toContainText("is live");
  await page.goto(`/${handle}`);
  await expect(page.getByRole("heading", { name: "Summer launch" })).toBeVisible();
  await expect(page.getByText(/Europe\/Madrid/)).toBeVisible();
  await expect(button("Continue to payment")).toBeDisabled();
  await button("Table").press("Space");
  await expect(page.getByText("Sunny lamp", { exact: true })).toHaveCount(0);
  const search = page.getByRole("searchbox");
  await search.fill("lamp");
  await expect(page.getByRole("status").filter({ hasText: "No matching results" })).toBeVisible();
  await button("Clear filters").click();
  await expect(search).toBeFocused();
  await expect(page.getByRole("listitem").filter({ hasText: "Sunny lamp" })).toBeVisible();
  await page.reload();
  await expect(search).toHaveValue("");
  await expect(button("All")).toHaveAttribute("aria-pressed", "true");
});
