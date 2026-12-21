import { expect, fixtureServerUrl, fixtureToken, test } from "../../support/fixture-owners";

test("a saved card uses a published title and summary until the entry becomes private", async ({
  page,
  request,
  seedOwner,
}) => {
  const owner = await seedOwner("pageforge");
  await page.goto("/studio/sites/new");
  await page.getByRole("textbox", { name: "Page title" }).fill("Reservations");
  await page.getByRole("button", { name: "Create page" }).click();
  await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+\/pages\/[a-f0-9-]+$/);
  const editor = page.url();
  const [, siteId, pageId] = editor.match(/sites\/([a-f0-9-]+)\/pages\/([a-f0-9-]+)/) ?? [];
  if (!siteId || !pageId) throw new Error("Missing editor URL");

  // Set up the connected collection independently of the page editing controls.
  const write = async (slug: string, revision: number, input: Record<string, unknown>) => {
    const response = await request.post(
      `${fixtureServerUrl}/rest/v1/rpc/pageforge_write_collection`,
      {
        data: {
          collection_slug: "journal",
          entry_slug: slug,
          expected_revision: revision,
          input,
          target_site: siteId,
        },
        headers: {
          authorization: `Bearer ${fixtureToken(owner, Math.floor(Date.now() / 1000) + 3600)}`,
        },
      },
    );
    await expect(response).toBeOK();
  };
  await write("", 0, { kind: "post", pageIds: [pageId], title: "News" });
  const entry = {
    body: "Article detail only",
    status: "published",
    summary: "Lunch on the terrace",
    tags: [],
    title: "Spring menu",
  };
  await write("spring", 0, entry);
  await write("winter", 0, { ...entry, status: "draft", title: "Private menu" });
  await page.reload();
  const add = (name: string) =>
    page.getByRole("group", { name }).getByRole("button", { exact: true, name: "Add" }).click();
  await add("Page tools");
  await page.getByRole("button", { exact: true, name: "Add FAQ" }).click();
  await add("Section tools");
  await page.getByRole("button", { exact: true, name: "Add card" }).click();
  await page.getByRole("textbox", { exact: true, name: "Title" }).fill("Seasonal menu");
  await page.getByRole("textbox", { exact: true, name: "Body" }).fill("Check back soon");
  await page.getByRole("combobox", { name: "Title source" }).click();
  const published = page.getByRole("option", { exact: true, name: "News · Spring menu" });
  await expect(published).toBeVisible();
  await expect(page.getByRole("option", { name: /Private menu/ })).toHaveCount(0);
  await published.click();
  await page.getByRole("combobox", { name: "Body source" }).click();
  await page.getByRole("option", { name: "News · Spring menu · Summary" }).click();
  const canvas = page.getByRole("region", { name: "Page canvas" });
  await expect(canvas.getByText(entry.title, { exact: true })).toBeVisible();
  await expect(canvas.getByText(entry.summary, { exact: true })).toBeVisible();
  await page.getByRole("button", { exact: true, name: "Done" }).click();
  await page.getByRole("button", { name: "Save design" }).click();
  await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
  await page.goto(`${editor}/preview`);
  await expect(page.getByText(entry.title, { exact: true })).toBeVisible();
  await expect(page.getByText(entry.summary, { exact: true })).toBeVisible();
  await expect(page.getByText(entry.body)).toHaveCount(0);

  await write("spring", 1, {
    ...entry,
    status: "draft",
    summary: "Private notes",
    title: "Unpublished changes",
  });
  await page.reload();
  await expect(page.getByText("Seasonal menu", { exact: true })).toBeVisible();
  await expect(page.getByText("Check back soon", { exact: true })).toBeVisible();
  await expect(
    page.getByText(/Spring menu|Lunch on the terrace|Private notes|Unpublished changes/),
  ).toHaveCount(0);
});
