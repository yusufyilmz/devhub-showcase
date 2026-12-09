import { expect, test } from "@playwright/test";

test("guest guide is keyboard operated, nonmodal and remembers a dismissed tip", async ({
  page,
}) => {
  await page.setViewportSize({ height: 800, width: 320 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en?lot=clock");

  const guide = page.getByRole("complementary", { name: "Auction guide" });
  const trigger = guide.getByRole("button", { name: "Auction guide" });
  await trigger.press("Enter");
  await expect(trigger).toBeFocused();
  await expect(guide.getByRole("heading", { name: "Check the bid increment" })).toBeVisible();
  await expect(guide.getByText("A watched auction opens soon")).toHaveCount(0);

  // Read both rectangles in one frame. The expanding nonmodal tip can cause
  // scrolling between separate Playwright element measurements.
  await expect
    .poll(async () =>
      page.evaluate(() => {
        const main = document.querySelector("main#main-content");
        const dock = document.querySelector('aside[aria-label="Auction guide"]');
        if (!main || !dock) return -1;
        return dock.getBoundingClientRect().top - main.getBoundingClientRect().bottom;
      }),
    )
    .toBeGreaterThanOrEqual(0);

  await guide.getByRole("button", { name: "Dismiss tip" }).click();
  await expect(trigger).toBeFocused();
  await page.reload();
  await trigger.press("Enter");
  await expect(guide.getByText("No new tips for this page right now.")).toBeVisible();

  await guide.getByRole("button", { name: "Mute guide" }).click();
  await page.goto("/en");
  await trigger.press("Enter");
  await expect(guide.getByText("The guide is muted on this device.")).toBeVisible();
  await guide.getByRole("button", { name: "Enable guide" }).click();
  await expect(guide.getByRole("heading", { name: "Find an auction" })).toBeVisible();
});
