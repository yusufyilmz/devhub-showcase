import { expect, type Page } from "@playwright/test";

/** Use only in disposable journeys that explicitly publish all fixture pages. */
export async function allowFixturePages(page: Page) {
  const publish = page.getByRole("button", { name: "Publish reviewed draft" });
  await expect(publish).toBeVisible();
  const links = page.getByRole("link", { name: /^Private · Change access for / });
  const count = await links.count();
  for (let i = 0; i < count; i++) {
    await links.first().click();
    await page.getByRole("button", { name: "Public · Visible to visitors" }).click();
    await page.getByRole("button", { name: "Save visibility change" }).click();
    await expect(page.getByText("Visibility saved to the draft.")).toBeVisible();
    await page.getByRole("link", { name: "Review publication" }).click();
    await expect(publish).toBeVisible();
    await expect(links).toHaveCount(count - i - 1);
  }
}
