import { fileURLToPath } from "node:url";

import { defineConfig, defineProject } from "vitest/config";

/** Vitest suites (`*.test.*`). Playwright journeys use `*.spec.*` under `tests/e2e` and `tests/visual`. */
const include = ["tests/**/*.test.{mjs,js,ts,tsx}", "app/**/*.test.{ts,tsx}"];

const exclude = [
  "**/node_modules/**",
  "**/dist/**",
  "**/.next/**",
  "tests/e2e/**",
  "tests/visual/**",
  "**/*.spec.{mjs,js,ts,tsx}",
  ".agents/**",
];

const shared = {
  fileParallelism: false,
  hookTimeout: 60_000,
  testTimeout: 120_000,
};

const unit = {
  ...shared,
  environment: "node",
  exclude: [...exclude, "tests/db/**"],
  include,
};

const root = fileURLToPath(new URL(".", import.meta.url));
const appConfig = defineConfig({
  // Next.js preserves JSX for its own compiler; Vitest must lower it for Vite 8 SSR.
  oxc: { jsx: { runtime: "automatic" } },
  resolve: { alias: { "@": root } },
  root,
});

export const mezatonlineUnitProject = defineProject({
  ...appConfig,
  test: { ...unit, name: "mezatonline" },
});

export default defineConfig({
  ...appConfig,
  test: {
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary"],
    },
    projects: [
      {
        extends: true,
        test: { ...unit, name: "unit" },
      },
      {
        extends: true,
        test: {
          ...shared,
          environment: "node",
          include: ["tests/db/**/*.test.mjs"],
          name: "db",
        },
      },
    ],
  },
});
