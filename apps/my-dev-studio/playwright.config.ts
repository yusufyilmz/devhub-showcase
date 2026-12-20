import { defineConfig, devices } from "@playwright/test";

import { env } from "@internal/config/env";

import { fixtureServerEnv } from "./uitests/fixture-env.mjs";

// One Playwright config for both Studio browser suites:
// - `uitests/e2e/`: behaviour tests, desktop + mobile projects (`pnpm test:e2e`).
// - `uitests/visual/`: screenshot tests (`pnpm test:ui`).
// Both suites share the fixture-backed Studio server on port 3100.
const baseURL = "http://localhost:3100";

export default defineConfig({
  expect: {
    toHaveScreenshot: {
      animations: "disabled",
      caret: "hide",
      maxDiffPixelRatio: 0.01,
    },
  },
  forbidOnly: Boolean(env.CI),
  fullyParallel: true,
  projects: [
    {
      name: "desktop-chromium",
      testDir: "uitests/e2e",
      testMatch: "**/*.spec.{ts,tsx}",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile-chromium",
      testDir: "uitests/e2e",
      testMatch: "**/*.spec.{ts,tsx}",
      use: { ...devices["Pixel 7"] },
    },
    {
      name: "visual-desktop",
      // One baseline per page and viewport, made in the pinned Linux image.
      snapshotPathTemplate: "{testDir}/__screenshots__/{projectName}/{arg}{ext}",
      testDir: "uitests/visual",
      testMatch: "**/*.spec.{ts,tsx}",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "visual-mobile",
      snapshotPathTemplate: "{testDir}/__screenshots__/{projectName}/{arg}{ext}",
      testDir: "uitests/visual",
      testMatch: "**/*.spec.{ts,tsx}",
      use: { ...devices["Pixel 7"] },
    },
  ],
  reporter: [["list"], ["html", { open: "never", outputFolder: "playwright-report" }]],
  retries: env.CI ? 1 : 0,
  use: {
    baseURL,
    // A failure screenshot is enough to triage; traces and videos slow every
    // retry down. Use `--trace on` locally when debugging.
    screenshot: "only-on-failure",
    trace: "off",
    video: "off",
  },
  webServer: [
    {
      command: "node --import tsx uitests/e2e/fixture-server.mjs",
      reuseExistingServer: false,
      url: "http://127.0.0.1:3101/health",
    },
    {
      command: "pnpm --filter my-dev-studio start --hostname 127.0.0.1 --port 3100",
      // `NEXT_PUBLIC_*` values only take effect when they were also set at
      // build time: build with `pnpm --filter my-dev-studio build:e2e`.
      env: fixtureServerEnv,
      reuseExistingServer: false,
      timeout: 120_000,
      url: baseURL,
    },
  ],
  workers: env.CI ? 1 : 2,
});
