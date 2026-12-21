import path from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig, mergeConfig } from "vitest/config";

import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";

import { baseConfig } from "./public-packages/devtools/vitest/base.ts";

const dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Single-process entry point for `vitest run` at the root (watch, coverage, IDE, and
 * `pnpm test:all`). Every package, app and tool keeps its own config and is listed here as
 * a project, so Turbo's per-package `test` task and this root run use the same settings.
 */
export default mergeConfig(
  baseConfig,
  defineConfig({
    test: {
      coverage: { provider: "v8", reporter: ["text", "json-summary"] },
      maxWorkers: process.env.CI ? 2 : 4,

      projects: [
        // Apps: mydevstudio, mydevportfolio and the Storybook host.
        "apps/*/vitest.config.mts",
        // Private workspace libraries: assistant, config, lib, pageforge, runtime, trello, types, utils.
        "packages/*/vitest.config.mts",
        // Published packages: devtools, services and ui.
        "public-packages/*/vitest.config.mts",

        // Real Chromium browser tests for Storybook.
        {
          // Not `extends: true`: the unit-test base empties every CSS file, which would leave
          // stories unstyled. Storybook's own config supplies aliases and plugins.
          extends: false,
          // Studio leaves JSX for Next.js to compile. Browser tests need the same transform as unit tests.
          oxc: baseConfig.oxc,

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
            // Browser tests use their own worker count, so they need their own group, run after unit tests.
            sequence: { groupOrder: 1 },
          },
        },
      ],
    },
  }),
);
