import { mockAssistantActions } from "../support/assistant-actions";
import { expect, readFixtureProfile, test } from "../support/fixture-owners";

test("full-screen Studio chat reviews, applies and explicitly saves a proposal", async ({
  page,
  seedOwner,
}) => {
  const owner = await seedOwner("chat");
  const assistant = await mockAssistantActions(page, () => ({
    changes: [{ field: "title", reason: "Requested wording", value: '"Frontend engineer"' }],
    summary: "A clearer role",
  }));
  await page.goto("/studio/chat");
  await expect(page.getByRole("heading", { name: "Where would you like to start?" })).toBeVisible();
  await page.getByRole("textbox", { name: "Your message" }).fill("Shorten my title");
  await page.getByRole("button", { exact: true, name: "Send message" }).click();
  await expect(page.getByRole("heading", { name: "Review proposed changes" })).toBeVisible();
  await expect(page.getByText("Private Studio", { exact: true })).toBeVisible();
  await expect(page.getByText("You review every change before it is saved.")).toBeVisible();
  await expect(page.getByRole("log")).toContainText("A clearer role");
  expect(await page.evaluate(() => JSON.stringify(sessionStorage))).not.toContain(
    "Shorten my title",
  );
  expect(assistant.saves).toBe(0);
  await page.getByRole("button", { exact: true, name: "Accept all proposed changes" }).click();
  await page.getByRole("button", { exact: true, name: "Apply selected changes to draft" }).click();
  expect(assistant.saves).toBe(0);
  await page.getByRole("button", { exact: true, name: "Save draft" }).click();
  await expect(
    page.getByText(
      "Saved privately. Publish from the editor to update your public website and CV.",
      { exact: true },
    ),
  ).toBeVisible();
  expect(assistant.saves).toBe(1);
  const result = await readFixtureProfile(page.request, owner);
  expect(result.document.title).toBe("Frontend engineer");
  expect(result.is_public).toBe(false);
});
