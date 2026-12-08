import { test } from "@playwright/test";

import { expectPageScreenshot } from "./support/screenshot";

// One full-page screenshot per public page. The `visual-desktop` and
// `visual-mobile` projects run each page once at their own viewport.
// Behaviour belongs in `uitests/e2e`; this suite only catches visual drift.
// Baselines come from the pinned Linux image: run the "Browser tests" workflow
// with `update_visual_baselines`, then commit the `visual-baselines` artifact
// into `__screenshots__/`.
const pages = [
  { name: "home", path: "/" },
  { name: "login", path: "/login" },
  { name: "portfolio", path: "/designer-example" },
  { name: "example-portfolio", path: "/portfolios/examples/maya-chen" },
];

for (const { name, path } of pages) {
  test(`${name} page`, async ({ page }) => {
    await expectPageScreenshot(page, path, {
      name,
      ready: (current) => current.getByRole("heading", { level: 1 }).first(),
    });
  });
}
