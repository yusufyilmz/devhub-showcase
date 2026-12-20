import { expect, portfolioUrl, signInAs, test } from "./fixtures";

test("finishes a private starter and returns to the same draft", async ({
  context,
  page,
  seedOwner,
}, info) => {
  const owner = await seedOwner("starter");
  await signInAs(context, owner);
  await page.goto("/start?layout=designer");
  await expect(page).toHaveURL(/\/setup\?layout=designer$/);
  await page.getByLabel("Full name").fill("Alex Example");
  await page.getByLabel("Professional title").fill("Design systems specialist");
  await page.getByLabel("Username", { exact: true }).fill(owner.username);
  await page.getByRole("button", { name: "Save private draft" }).click();
  await expect(page).toHaveURL(`${portfolioUrl}/${owner.username}/edit`);
  await page.goto("/start");
  await expect(page).toHaveURL(`${portfolioUrl}/${owner.username}/edit`);
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveValue(
    "Alex Example",
  );
  await page.screenshot({ path: info.outputPath("private-editor.png") });
  const pdf = await page.request.get(`/api/cv?profileId=${owner.profileId}`);
  await expect(pdf).toBeOK();
  expect(pdf.headers()["cache-control"]).toContain("no-store");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

test("refuses a second owner's URL and private PDF", async ({
  context,
  page,
  request,
  seedOwner,
}) => {
  const first = await seedOwner("publication", { document: { name: "First private fixture" } });
  const other = await seedOwner("publication");
  const url = `/api/cv?profileId=${first.profileId}`;
  expect((await request.get(url)).status()).toBe(403);
  await signInAs(context, other);
  const response = await page.goto(`/${first.username}/edit`);
  expect(await response?.text()).not.toContain("First private fixture");
  await expect(page.getByRole("textbox", { exact: true, name: "Full name" })).toHaveCount(0);
  expect((await page.request.get(url)).status()).toBe(404);
});
