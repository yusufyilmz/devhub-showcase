import { defineConfig } from "vitest/config";

/**
 * Single-process entry point for unit tests at the root (`pnpm test:unit`, watch, coverage and
 * IDE). Every package, app and tool keeps its own config and is listed here as a project, so
 * Turbo's per-package `test` task and this root run use the same settings. Storybook browser
 * tests live in `vitest.storybook.config.mts`; run them with `pnpm test:storybook`.
 */
export default defineConfig({
  envDir: false,
  test: {
    coverage: { provider: "v8", reporter: ["text", "json-summary"] },
    // With `--changed`, only a config change reruns everything. Vitest's default also lists every
    // package.json, so one manifest edit ran the whole repository. `verify` covers dependency
    // changes through Turbo.
    forceRerunTriggers: ["**/{vitest,vite}.config.*"],
    name: "root",
    // maxWorkers,
    pool: "vmThreads",
    projects: [
      // Apps: mystudio, mydevportfolio and the Storybook host.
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
});
