import { resolve } from "node:path";

import { defineConfig, devices } from "@playwright/test";

import { fixtureEnv } from "./uitests/fixture-env.mjs";

const together = process.env.MYDEVPORTFOLIO_COMPAT === "1";
const studio = resolve(__dirname, "../my-dev-studio");

function studioHost(port: number, builder: boolean) {
  const url = `http://localhost:${port}`;
  return {
    command: `node node_modules/next/dist/bin/next start -H 127.0.0.1 -p ${port}`,
    cwd: studio,
    env: {
      ...fixtureEnv,
      CRON_SECRET: "fixture-only-scheduler-secret-32-characters",
      DATABASE_URL: "",
      NEXT_PUBLIC_SITE_URL: fixtureEnv.MYDEVSTUDIO_ORIGIN,
      OPENAI_API_KEY: "",
      PAGEFORGE_BUILDER: String(builder),
      SUPABASE_DB_URL: "",
      WEB_PUSH_PRIVATE_KEY: "",
      WEB_PUSH_PUBLIC_KEY: "",
      WEB_PUSH_SUBJECT: "",
    },
    timeout: 120_000,
    url,
  };
}

export default defineConfig({
  forbidOnly: Boolean(process.env.CI),
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { height: 900, width: 1440 } },
    },
    { name: "phone", use: { ...devices["Pixel 7"], viewport: { height: 844, width: 390 } } },
  ],
  reporter: "list",
  testDir: "./uitests",
  testIgnore: together ? [] : ["**/compatibility/**", "**/integration/**"],
  testMatch: "**/*.spec.ts",
  timeout: 60_000,
  use: { baseURL: fixtureEnv.MYDEVPORTFOLIO_ORIGIN, screenshot: "only-on-failure" },
  webServer: [
    {
      command: "node --import tsx uitests/e2e/fixture-server.mjs",
      cwd: studio,
      url: `${fixtureEnv.NEXT_PUBLIC_SUPABASE_URL}/health`,
    },
    ...(together ? [studioHost(3100, true), studioHost(3103, false)] : []),
    {
      command: "node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3102",
      env: fixtureEnv,
      timeout: 120_000,
      url: fixtureEnv.MYDEVPORTFOLIO_ORIGIN,
    },
  ],
  workers: 1,
});
