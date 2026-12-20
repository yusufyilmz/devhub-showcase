import { randomUUID } from "node:crypto";

import type { Page } from "@playwright/test";

import { createEmptyProfile } from "@internal/types";

import { expect, portfolioUrl, signInAs, studioUrl, test } from "../fixtures";

const button = (page: Page, name: string) => page.getByRole("button", { exact: true, name });

async function publish(page: Page, revision: number) {
  await button(page, "Review and publish").click();
  await button(page, "Review publication").click();
  for (const name of ["Review website snapshot changes", "Review public CV snapshot changes"]) {
    const summary = page.getByText(name, { exact: true });
    const details = page.locator("details").filter({ has: summary });
    await summary.click();
    await expect(details.getByText("Suggested value", { exact: true })).toBeVisible();
    await summary.click();
  }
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
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(
    "Publication Owner",
  );
  await publish(page, 1);
  await expect(page.getByRole("link", { name: /Open published portfolio/ })).toHaveAttribute(
    "href",
    url,
  );
  await page.screenshot({ path: info.outputPath("publication.png") });
  await page.reload();
  await page
    .getByRole("textbox", { exact: true, name: "Full name" })
    .fill("Updated fictional owner");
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
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(
    "Updated fictional owner",
  );
});

test("a new owner claims a handle, saves privately and publishes both outputs for the first time", async ({
  context,
  page,
  request,
  seedOwner,
}, info) => {
  // The Studio fixture supports personal PATCH but no personal INSERT. Start at the
  // same empty, private row that first sign-in provisions, including its temporary handle.
  const owner = await seedOwner("starter", {
    document: { ...createEmptyProfile({ email: "new-owner@example.test" }) },
    username: `cv-${randomUUID()}`,
  });
  const username = `first-${owner.ownerId.slice(0, 8)}`;
  const url = `${studioUrl}/${username}`;
  const start = "/start?layout=designer";
  await page.goto(start);
  await expect(page).toHaveURL(`${portfolioUrl}/login?layout=designer`);
  await signInAs(context, owner);
  await page.goto(start);
  await expect(page).toHaveURL(`${portfolioUrl}/setup?layout=designer`);
  await expect(button(page, "Designer")).toHaveAttribute("aria-pressed", "true");
  const handle = page.getByRole("textbox", { exact: true, name: "Username" });
  await expect(handle).toHaveValue("");
  await expect(page.getByText(owner.username)).toHaveCount(0);
  await expect(button(page, "Save private draft")).toBeDisabled();

  const name = "Alex Example";
  await page.getByLabel("Full name", { exact: true }).fill(name);
  await page.getByLabel("Professional title", { exact: true }).fill("Product designer");
  await handle.fill(username);
  await button(page, "Save private draft").click();
  await expect(page).toHaveURL(`${portfolioUrl}/${username}/edit`);
  await page.goto("/start");
  await expect(page).toHaveURL(`${portfolioUrl}/${username}/edit`);
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(name);
  await expect(page.getByText(/Saved privately.*Revision 2/)).toBeVisible();

  const privatePdf = await page.request.get(`/api/cv?profileId=${owner.profileId}&revision=2`);
  await expect(privatePdf).toBeOK();
  expect(privatePdf.headers()["cache-control"]).toContain("no-store");
  expect((await privatePdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  for (const path of ["", "/cv.pdf"]) expect((await request.get(url + path)).status()).toBe(404);

  await publish(page, 2);
  await expect(page.getByRole("link", { name: /Open published portfolio/ })).toHaveAttribute(
    "href",
    url,
  );
  await page.goto(url);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(name);
  await expect(page.getByText(owner.email, { exact: true })).toHaveCount(0);
  await page.screenshot({ path: info.outputPath("first-publication.png") });
  const publicPdf = await request.get(`${url}/cv.pdf`);
  await expect(publicPdf).toBeOK();
  expect((await publicPdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
});
