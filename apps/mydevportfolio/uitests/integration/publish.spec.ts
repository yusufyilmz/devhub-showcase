import type { Page } from "@playwright/test";

import { expect, signInAs, studioUrl, test } from "../fixtures";

const button = (page: Page, name: string) => page.getByRole("button", { exact: true, name });

async function publish(page: Page, revision: number) {
  await button(page, "Review and publish").click();
  await button(page, "Review publication").click();
  await expect(page.getByText("Review website snapshot changes")).toBeVisible();
  await expect(page.getByText("Review public CV snapshot changes")).toBeVisible();
  await button(page, "Confirm publication").click();
  await expect(page.getByText(`Published revision ${revision}.`, { exact: false })).toBeVisible();
}

test("a private save stays off Studio until republish, and withdrawal keeps the draft", async ({
  context,
  page,
  request,
  seedOwner,
}, info) => {
  const owner = await seedOwner("publication");
  const url = `${studioUrl}/${owner.username}`;
  await signInAs(context, owner);
  await page.goto("/start");
  await expect(page.getByLabel("Full name", { exact: true })).toHaveValue("Publication Owner");
  await publish(page, 1);
  await expect(page.getByRole("link", { name: /Open published portfolio/ })).toHaveAttribute(
    "href",
    url,
  );
  await page.screenshot({ path: info.outputPath("publication.png") });
  await page.reload();
  await page.getByLabel("Full name", { exact: true }).fill("Updated fictional owner");
  await button(page, "Save changes").click();
  await expect(page.getByText(/Saved privately.*Revision 2/)).toBeVisible();
  const before = await request.get(url);
  await expect(before).toBeOK();
  expect(await before.text()).not.toContain("Updated fictional owner");
  await publish(page, 2);
  expect(await (await request.get(url)).text()).toContain("Updated fictional owner");
  await expect(await request.get(`${url}/cv.pdf`)).toBeOK();
  page.once("dialog", (dialog) => dialog.accept());
  await button(page, "Withdraw public website and CV").click();
  await expect(page.getByText("Your saved draft is private until you publish it.")).toBeVisible();
  for (const path of ["", "/cv.pdf"]) expect((await request.get(url + path)).status()).toBe(404);
  await page.reload();
  await expect(page.getByLabel("Full name", { exact: true })).toHaveValue(
    "Updated fictional owner",
  );
});
