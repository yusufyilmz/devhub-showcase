import { defineConfig, mergeConfig } from "vitest/config";

import { baseConfig } from "./public-packages/devtools/vitest/base.ts";

/**
 * Single-process entry point for unit tests at the root (`pnpm test:unit`, watch, coverage and
 * IDE). Every package, app and tool keeps its own config and is listed here as a project, so
 * Turbo's per-package `test` task and this root run use the same settings. Storybook browser
 * tests live in `vitest.storybook.config.mts`; run them with `pnpm test:storybook`.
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

        // Storybook's test panel and `storybook tools test run` (@storybook/addon-vitest) only look
        // for a `vitest.config.*` that names the addon, then start Vitest with STORYBOOK_CONFIG_DIR
        // set. Only that runner gets the browser project here.
        // biome-ignore lint/suspicious/noUndeclaredEnvVars: Turbo runs package configs, never this root file.
        ...(process.env.STORYBOOK_CONFIG_DIR ? ["./vitest.storybook.config.mts"] : []),
      ],
    },
  }),
);
