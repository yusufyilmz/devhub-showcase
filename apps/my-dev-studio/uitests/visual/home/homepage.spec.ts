import { test } from "@playwright/test";

import { expectPageScreenshot } from "../support/screenshot";

// Example visual test: one full-page screenshot per page. Baselines live next
// to this file in `homepage.spec.ts-snapshots/`. Update them deliberately with
// `pnpm --filter my-dev-studio test:ui --update-snapshots`.
test.describe("homepage visuals", () => {
  test("homepage matches the desktop baseline", async ({ page }) => {
    await page.setViewportSize({ height: 900, width: 1280 });
    await expectPageScreenshot(page, "/", {
      name: "homepage-desktop",
      ready: (page) => page.getByRole("heading", { level: 1 }),
    });
  });
});
