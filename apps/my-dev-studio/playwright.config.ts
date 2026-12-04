import { defineConfig, devices } from "@playwright/test";

import { env } from "@shared/env";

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
      name: "visual-chromium",
      testDir: "uitests/visual",
      testMatch: "**/*.spec.{ts,tsx}",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  reporter: [["list"], ["html", { open: "never", outputFolder: "playwright-report" }]],
  retries: env.CI ? 1 : 0,
  use: {
    baseURL,
    screenshot: "on",
    trace: "on-first-retry",
    video: "on-first-retry",
  },
  webServer: [
    {
      command: "node --import tsx uitests/e2e/fixture-server.mjs",
      reuseExistingServer: false,
      url: "http://127.0.0.1:3101/health",
    },
    {
      command: "pnpm --filter my-dev-studio start --hostname 127.0.0.1 --port 3100",
      env: {
        CRON_SECRET: "fixture-only-scheduler-secret-32-characters",
        NEXT_PUBLIC_SITE_URL: "http://localhost:3100",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "e2e-public-placeholder",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "e2e-public-placeholder",
        NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:3101",
        OPENAI_API_KEY: "",
        PAGEFORGE_BUILDER: "true",
        REDIS_TOKEN: "",
        REDIS_URL: "",
        SUPABASE_SERVICE_ROLE_KEY: "fixture-scheduler-service",
      },
      reuseExistingServer: false,
      timeout: 120_000,
      url: baseURL,
    },
    {
      command: "pnpm --filter my-dev-studio start --hostname 127.0.0.1 --port 3102",
      env: {
        NEXT_PUBLIC_SITE_URL: "http://localhost:3102",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "",
        NEXT_PUBLIC_SUPABASE_URL: "",
        OPENAI_API_KEY: "",
        REDIS_TOKEN: "",
        REDIS_URL: "",
      },
      reuseExistingServer: false,
      timeout: 120_000,
      url: "http://localhost:3102",
    },
  ],
  workers: env.CI ? 1 : 2,
});
