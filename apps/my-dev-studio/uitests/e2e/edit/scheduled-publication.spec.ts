import { openEditor, selectEditorSection } from "../support/editor";
import { expect, makeSchedulesDue, test } from "../support/fixture-owners";

test.use({ timezoneId: "Europe/Madrid" });
test("reviewed scheduled snapshots survive later edits, execute once, and can be cancelled", async ({
  page,
  browser,
  seedOwner,
}) => {
  const owner = await seedOwner("schedule");
  const { username } = owner;
  const visitor = await browser.newContext();
  try {
    await page.goto(`/${username}/edit`);
    await openEditor(page);
    await page.getByRole("button", { exact: true, name: "Review & publish" }).click();
    await page.getByRole("button", { exact: true, name: "Review publication" }).click();
    const date = page.getByLabel("Publish date and time (Europe/Madrid)");
    await date.fill("2027-03-28T02:30");
    await expect(
      page.getByRole("button", { name: "Confirm scheduled publication" }),
    ).toBeDisabled();
    await date.fill("2027-01-01T12:00");
    await expect(page.locator(".publication-schedule")).toContainText("2027-01-01T11:00:00.000Z");
    await page.getByRole("button", { name: "Confirm scheduled publication" }).click();
    await expect(page.locator(".publication-schedule")).toContainText("pending");
    expect((await visitor.request.get(`http://localhost:3100/${username}`)).status()).toBe(404);
    await selectEditorSection(page, "Profile");
    await page
      .getByRole("textbox", { exact: true, name: "Full name" })
      .fill("Later private scheduled draft");
    await page.getByRole("button", { exact: true, name: "Save changes" }).click();
    await expect(page.locator(".editor-success")).toContainText("Saved privately");
    expect(
      (await visitor.request.get("http://localhost:3100/api/cron/publications")).status(),
    ).toBe(403);
    await makeSchedulesDue(page.request, owner);
    const run = () =>
      page.request.get("/api/cron/publications", {
        headers: { Authorization: "Bearer fixture-only-scheduler-secret-32-characters" },
      });
    expect((await run()).status()).toBe(200);
    expect(await (await run()).json()).toEqual({ completed: 0 });
    const publicPage = await visitor.newPage();
    await publicPage.goto(`/${username}`);
    await expect(publicPage.getByRole("heading", { level: 1 })).toContainText("Publication Owner");
    await expect(publicPage.locator("body")).not.toContainText("Later private scheduled draft");
    await page.getByRole("button", { exact: true, name: "Review & publish" }).click();
    await page.getByRole("button", { name: "Refresh schedule status" }).click();
    await expect(page.locator(".publication-schedule")).toContainText("completed");
    await page.getByRole("button", { exact: true, name: "Review & publish" }).click();
    await page.getByRole("button", { exact: true, name: "Review publication" }).click();
    await date.fill("2027-01-01T13:00");
    await page.getByRole("button", { name: "Confirm scheduled publication" }).click();
    await page.getByRole("button", { name: "Cancel scheduled publication" }).click();
    await expect(page.locator(".publication-schedule")).toContainText("cancelled");
    await makeSchedulesDue(page.request, owner);
    expect(await (await run()).json()).toEqual({ completed: 0 });
  } finally {
    await visitor.close();
  }
});
