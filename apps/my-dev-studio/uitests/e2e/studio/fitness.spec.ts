import { expect, test } from "../support/fixture-owners";

test("private fitness requires a confirmed account", async ({ page }) => {
  await page.goto("/studio/fitness");
  await expect(page).toHaveURL(/\/login(?:\?|$)/);
});
test("the browser fixture cannot inherit an external fitness database", async ({
  page,
  seedOwner,
}) => {
  await seedOwner("publication");
  await page.goto("/studio/fitness");
  await expect(
    page.getByText("Couldn’t load your schedule. Check the connection and try again."),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Add workout" })).toHaveCount(0);
});
test("fitness workspace keeps account identity through meal and reminder saves", async ({
  page,
  seedOwner,
}) => {
  const owner = await seedOwner("publication");
  const date = "2026-12-19";
  let revision = 4;
  let completed = false;
  let enabled = false;
  const moves: string[] = [];
  await page.route("**/studio/fitness/notifications**", (route) =>
    route.fulfill({ json: { configured: false } }),
  );
  await page.route("**/studio/fitness/data", async (route) => {
    const req = route.request();
    expect(req.headers()["x-fitness-account"]).toBe(owner.ownerId);
    if (req.method() === "POST") {
      const data = req.postDataJSON();
      expect(data.revision).toBe(revision);
      expect(data.date).toBe(date);
      const { change } = data;
      moves.push(change.action);
      if (change.action === "complete") {
        expect(change.id).toBe("meal");
        completed = change.done;
      } else if (change.action === "reminders") {
        enabled = change.enabled;
      }
      revision++;
    }
    await route.fulfill({
      json: {
        activities: [
          {
            completed,
            id: "meal",
            items: [{ checked: completed, id: "oats", title: "Oats" }],
            kind: "meal",
            sets: [],
            time: "08:00",
            title: "Porridge",
          },
        ],
        date,
        enabled,
        notices: [],
        reminders: [],
        revision,
        timezone: "UTC",
      },
    });
  });
  await page.goto("/studio/fitness");
  await page.getByRole("button", { name: "Porridge" }).click();
  await page.getByRole("button", { name: "Mark as eaten" }).click();
  await expect(page.getByRole("button", { name: "Undo" })).toBeEnabled();
  await page.getByText("Reminders", { exact: true }).click();
  await page.getByRole("switch", { name: "Fitness reminders" }).click();
  await page.getByRole("button", { name: "Save reminders" }).click();
  await expect.poll(() => moves).toEqual(["complete", "reminders"]);
  await page.reload();
  await page.getByRole("button", { name: "Porridge" }).click();
  await expect(page.getByRole("button", { name: "Undo" })).toBeEnabled();
  await page.getByText("Reminders", { exact: true }).click();
  await expect(page.getByRole("switch", { name: "Fitness reminders" })).toBeChecked();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
});
