import { expect, type Page } from "@playwright/test";

export async function saveFaqDesign(page: Page) {
  const tools = page.getByRole("group", { name: "Page tools" });
  await tools.getByRole("button", { exact: true, name: "Add" }).click();
  await page.getByRole("button", { exact: true, name: "Add FAQ" }).click();
  await page.getByRole("button", { exact: true, name: "Done" }).click();
  await page.getByRole("button", { name: "Save design" }).click();
  await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
}
