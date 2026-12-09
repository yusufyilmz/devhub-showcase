import { defineConfig } from "@playwright/test";
import {
  playwrightTestSettings,
  testAppUrl,
  testBrowserBinary,
} from "@shared/env/mezatonline-test";

const localApp = "http://127.0.0.1:3100";
const settings = playwrightTestSettings();
const baseURL = settings.app;
const localSupabase = "http://127.0.0.1:55321";
const executablePath = testBrowserBinary();

if (!["127.0.0.1", "localhost", "[::1]"].includes(new URL(baseURL).hostname)) {
  throw new Error("Playwright requires a local app URL");
}

// Visual projects read the public catalog. E2E publishes lots and deletes them in afterAll,
// so a full run waits for that cleanup. `pnpm test:visual` passes --no-deps and stays visual-only.
const visualProject = {
  dependencies: ["e2e"],
  testDir: "./tests/visual",
  testIgnore: "**/homepage-hero.spec.mjs",
};

const desktopVisualProject = {
  dependencies: ["e2e"],
  testDir: "./tests/visual",
};

export default defineConfig({
  projects: [
    { name: "e2e", testDir: "./tests/e2e" },
    {
      ...visualProject,
      name: "mobile-dark",
      use: { colorScheme: "dark", viewport: { height: 800, width: 320 } },
    },
    {
      ...visualProject,
      name: "mobile-light",
      use: { colorScheme: "light", viewport: { height: 800, width: 320 } },
    },
    {
      ...visualProject,
      name: "tablet-dark",
      use: { colorScheme: "dark", viewport: { height: 1024, width: 768 } },
    },
    {
      ...visualProject,
      name: "tablet-light",
      use: { colorScheme: "light", viewport: { height: 1024, width: 768 } },
    },
    {
      ...desktopVisualProject,
      name: "desktop-dark",
      use: { colorScheme: "dark", viewport: { height: 900, width: 1280 } },
    },
    {
      ...desktopVisualProject,
      name: "desktop-light",
      use: { colorScheme: "light", viewport: { height: 900, width: 1280 } },
    },
  ],
  use: {
    baseURL,
    launchOptions: { executablePath },
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: testAppUrl()
    ? undefined
    : {
        command: "pnpm start",
        env: {
          MEZATONLINE_TEST_SUPABASE_ADMIN_KEY: "",
          NEXT_PUBLIC_SUPABASE_URL: localSupabase,
          TEST_SUPABASE_ADMIN_KEY: "",
        },
        url: `${localApp}/en/sign-in`,
      },
});
