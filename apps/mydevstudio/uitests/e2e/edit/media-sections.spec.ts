import { openEditor, selectEditorOption, selectEditorSection } from "../support/editor";
import { expect, test } from "../support/fixture-owners";
import { confirmPublication } from "../support/publication";

test("owner saves a video hero and YouTube section and visitors with reduced motion see a paused background", async ({
  page,
  context,
  seedOwner,
}) => {
  const { username } = await seedOwner("media");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/test-background.mp4", (route) => route.abort());
  await page.goto(`/${username}/edit`);
  await openEditor(page);
  await selectEditorSection(page, "Appearance");
  await page.getByLabel("Use hero background").check();
  await selectEditorOption(page, "Background type", "Video");
  await page.getByLabel("Background media URL").fill("http://localhost:3100/test-background.mp4");
  await page.getByLabel("Video poster URL").fill("http://localhost:3100/examples/orbit-brand.svg");
  await selectEditorSection(page, "Custom sections");
  await selectEditorOption(page, "Section starter", "YouTube");
  await page.getByRole("button", { exact: true, name: "Add custom section" }).click();
  await page.getByRole("button", { exact: true, name: "+ Add section items" }).click();
  await page.getByRole("textbox", { exact: true, name: "Item title" }).fill("A new film");
  await page
    .getByRole("textbox", { exact: true, name: "Item link" })
    .fill("https://youtu.be/M7lc1UVf-VE");
  await page.getByRole("button", { exact: true, name: "Save changes" }).click();
  await confirmPublication(page);
  await expect(page.getByRole("status")).toContainText("Saved privately.");
  await page.reload();
  await openEditor(page);
  await selectEditorSection(page, "Appearance");
  await expect(page.getByLabel("Background media URL")).toHaveValue(
    "http://localhost:3100/test-background.mp4",
  );
  await context.clearCookies();
  await page.goto(`/${username}`);
  await expect(
    page.getByRole("button", { exact: true, name: "Play background video" }),
  ).toBeVisible();
  expect(
    await page
      .locator(".hero-surface video")
      .evaluate((node: HTMLVideoElement) => node.paused && node.muted),
  ).toBe(true);
  const film = page.getByRole("article").filter({
    has: page.getByRole("heading", { exact: true, name: "A new film" }),
  });
  await expect(film.getByRole("button", { name: "Load YouTube video: A new film" })).toBeVisible();
  await expect(film.locator("iframe")).toHaveCount(0);
});
