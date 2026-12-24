import path from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";

import { oxc } from "./public-packages/devtools/testing/shared.ts";

const dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Real Chromium browser tests for every Storybook story. `pnpm test:storybook` runs this config
 * directly; the root `vitest.config.mts` adds it as a project only for Storybook's own test runner.
 */
export default defineConfig({
  // Not built on the unit-test configs: they empty every CSS file, which would leave stories
  // unstyled. Storybook's own config supplies aliases and plugins.
  // Studio leaves JSX for Next.js to compile. Browser tests need the same transform as unit tests.
  oxc,

  plugins: [
    storybookTest({
      configDir: path.join(dirname, "apps/storybook-app/.storybook"),
    }),
  ],

  test: {
    browser: {
      enabled: true,
      headless: true,

      instances: [
        {
          browser: "chromium",
        },
      ],

      provider: playwright({}),
    },
    name: "storybook",
    // Browser tests use their own worker count. A separate group keeps them apart from unit
    // projects whenever both load in one Vitest run.
    sequence: { groupOrder: 1 },
  },
});
