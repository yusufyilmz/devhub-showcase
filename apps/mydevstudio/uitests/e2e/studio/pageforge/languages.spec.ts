import { randomUUID } from "node:crypto";

import { expect, test } from "../../support/fixture-owners";
import { allowFixturePages } from "../../support/pageforge-audience";

test("language links change for visitors only after publication", async ({
  browser,
  page,
  seedOwner,
}) => {
  test.slow();
  await seedOwner("pageforge");
  const handle = `translation-${randomUUID().slice(0, 8)}`;
  await page.goto("/studio/sites/templates?starter=studio-starter");
  await page.getByLabel("Site name").fill("Studio journal");
  await page.getByLabel("Site handle").fill(handle);
  await page.getByRole("button", { name: "Create site and manage pages" }).click();
  await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);

  const languages = `${page.url()}/languages`;
  const home = new URL(`/${handle}`, languages).href;
  await page.goto(languages);
  const fields = page.getByRole("main").getByRole("combobox");
  await expect(fields).toHaveCount(2);
  // Link two authored pages. The language switch must never rewrite their content.
  await fields.first().click();
  await page.getByRole("option", { exact: true, name: "Home" }).click();
  await fields.last().click();
  await page.getByRole("option", { exact: true, name: "About" }).click();
  await page.getByRole("button", { name: "Link translation" }).click();
  await expect(page.getByText("Draft translation settings saved.")).toBeVisible();
  await expect(page.getByText("TR · Private")).toBeVisible();

  const guest = await browser.newPage({ viewport: page.viewportSize() });
  try {
    expect((await guest.request.get(`${home}/tr`)).status()).toBe(404);
    await page.getByRole("link", { name: "Review publication" }).click();
    await allowFixturePages(page);
    await page.getByRole("button", { name: "Publish reviewed draft" }).click();
    await expect(page.getByRole("main").getByRole("status")).toContainText("is live");
    await page.goto(languages);
    await expect(page.getByText("EN · Published")).toBeVisible();
    await expect(page.getByText("TR · Published")).toBeVisible();

    await guest.goto(home);
    const switcher = guest.getByRole("navigation", { name: "Page language" });
    await switcher.getByRole("link", { name: "Türkçe" }).press("Enter");
    await expect(guest).toHaveURL(`${home}/tr`);
    await page.getByRole("button", { name: "Unlink" }).click();
    await expect(page.getByText(/Still linked in the live release/)).toBeVisible();
    await guest.reload();
    await guest
      .getByRole("navigation", { name: "Sayfa dili" })
      .getByRole("link", { name: "English" })
      .click();
    await expect(guest).toHaveURL(home);
  } finally {
    await guest.close();
  }
});
