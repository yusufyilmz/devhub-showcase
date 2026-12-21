import { expect, test } from "@playwright/test";

import { test as ownerTest } from "../support/fixture-owners";

test("Studio tasks can be created, completed, and deleted", async ({ page, context }, info) => {
  const mobile = info.project.name.startsWith("mobile");
  const id = `83838383-8383-4383-8383-83838383838${mobile ? 1 : 0}`;
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const token = [
    "fixture",
    Buffer.from(JSON.stringify({ exp, sub: id })).toString("base64url"),
    "signature",
  ].join(".");
  await context.addCookies([
    {
      name: "sb-127-auth-token",
      sameSite: "Lax",
      url: "http://localhost:3100",
      value: `base64-${Buffer.from(
        JSON.stringify({
          access_token: token,
          expires_at: exp,
          expires_in: 3600,
          refresh_token: "fixture-refresh",
          token_type: "bearer",
          user: { email: "ai-owner@example.test", id },
        }),
      ).toString("base64url")}`,
    },
  ]);

  await page.goto("/");
  const header = page.getByRole("banner").first();
  await header.getByRole("button", { name: "Profile menu" }).click();
  const calendarLink = page.getByRole("menuitem", { name: "My Calendar" });
  await expect(calendarLink).toHaveAttribute("href", "/studio/calendar");
  await calendarLink.click();
  await expect(page.getByRole("heading", { name: "My Calendar" })).toBeVisible();
  const title = "Review the fixture roadmap";
  const month = page.getByRole("region", { name: "Month calendar" });
  const day = month.locator('[data-slot="scheduling-day-cell"][data-state="default"]').first();
  const selectedDate = await day.getAttribute("data-date");
  expect(selectedDate).toBeTruthy();
  const selectedDay = month.locator(
    `[data-slot="scheduling-day-cell"][data-date="${selectedDate}"]`,
  );
  await selectedDay.click();
  await expect(selectedDay).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Add task for this day" }).click();
  const add = page.getByRole("dialog", { name: "Add task" });
  await expect(add.getByLabel("Date", { exact: true })).toHaveValue(selectedDate ?? "");
  await add.getByLabel("Title").fill(title);
  await add.getByLabel("Time (optional)").fill("09:30");
  await add.getByRole("button", { name: "Add task" }).click();

  const editButton = page.getByRole("button", { name: `Edit ${title}` });
  await expect(editButton).toBeVisible();
  await page.reload();
  await selectedDay.click();
  await editButton.click();
  const edit = page.getByRole("dialog", { name: "Edit task" });
  await expect(edit.getByLabel("Time (optional)")).toHaveValue("09:30");
  await page.keyboard.press("Escape");
  await expect(editButton).toBeFocused();
  if (!mobile) {
    await page.getByRole("radio", { name: "Week" }).click();
    const week = page.getByRole("region", { name: "Week calendar" });
    const event = week.getByRole("button", { name: new RegExp(title) });
    await event.dragTo(week.locator(`[data-date="${selectedDate}"] [data-calendar-hour="10"]`));
    await expect(page.getByText("Task moved.")).toBeVisible();
    await expect(event).toContainText("10:00–11:00");
  }
  await editButton.click();
  await edit.getByLabel("Completed").check();
  await edit.getByRole("button", { name: "Save changes" }).click();
  await expect(
    page.getByRole("region", { name: /^Agenda for/ }).getByText("Completed"),
  ).toBeVisible();

  await page.getByRole("radio", { name: "Week" }).click();
  await expect(page.getByRole("region", { name: "Week calendar" })).toBeVisible();
  const source = page.getByRole("combobox", { name: "Calendar source" });
  await source.click();
  await page.getByRole("option", { name: "Google Calendar" }).click();
  await expect(editButton).toHaveCount(0);
  await source.click();
  await page.getByRole("option", { name: "Studio tasks" }).click();
  await editButton.click();
  page.once("dialog", (dialog) => dialog.accept());
  await edit.getByRole("button", { name: "Delete task" }).click();
  await expect(page.getByText("Task deleted.")).toBeVisible();
  await expect(editButton).toHaveCount(0);
  await expect(page.getByRole("button", { exact: true, name: "Add task" })).toBeFocused();
});

test("My Calendar redirects signed-out visitors", async ({ page }) => {
  await page.goto("/studio/calendar");
  await expect(page).toHaveURL(/\/login(?:\?|$)/);
});

ownerTest("Quick edits stay in sync with the signed-in agenda", async ({ page, seedOwner }) => {
  await seedOwner("publication");
  await page.goto("/studio/calendar");
  const toggle = page.getByText("Quick edits", { exact: true });
  await toggle.click();
  const quick = page.getByRole("region", { name: "Studio tasks" });
  const input = quick.getByRole("textbox", { name: "Task name" });
  await input.fill("Pack prints");
  await quick.getByRole("button", { name: "Quick add" }).click();
  await quick.getByRole("button", { name: "Rename Pack prints" }).click();
  await input.fill("Collect prints");
  await quick.getByRole("button", { name: "Save changes" }).click();
  await quick.getByRole("checkbox", { name: "Toggle Collect prints" }).click();
  await expect(
    page.getByRole("region", { name: /^Agenda for/ }).getByText("Completed"),
  ).toBeVisible();
  await page.reload();
  await toggle.click();
  await expect(quick.getByRole("checkbox", { name: "Toggle Collect prints" })).toBeChecked();
  await expect(page.getByRole("link", { name: "Fitness agenda" })).toHaveAttribute(
    "href",
    "/studio/fitness",
  );
});
