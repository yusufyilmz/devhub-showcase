import path from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig, mergeConfig } from "vitest/config";

import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";

import { mezatonlineUnitProject } from "./apps/mezatonline/vitest.config.mjs";
import { baseConfig } from "./tools/test/vitest/base";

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
      coverage: {
        include: [
          "packages/lib/src/services/portfolio/index.ts",
          "packages/lib/src/services/portfolio/formatter.ts",
          "packages/lib/src/services/portfolio/resource-manager.ts",
          "packages/lib/src/repositories/portfolio/**",
          "packages/utils/src/date/**",
          "packages/assistant/src/cv/model/formatter.ts",
        ],
        provider: "v8",
      },

      projects: [
        "apps/*/vitest.config.mts",
        mezatonlineUnitProject,
        "packages/*/vitest.config.mts",
        "tools/*/vitest.config.mts",

        // Real Chromium browser tests for Storybook.
        {
          // Not `extends: true`: the unit-test base empties every CSS file, which would leave
          // stories unstyled. Storybook's own config supplies aliases and plugins.
          extends: false,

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
          },
        },
      ],
    },
  }),
);
