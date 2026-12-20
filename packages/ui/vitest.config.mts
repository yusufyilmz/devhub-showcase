import { defineConfig } from "vitest/config";

export default defineConfig({
  oxc: { jsx: { runtime: "automatic" } },
  test: {
    environment: "node",
    hookTimeout: 30000,
    maxWorkers: process.env.CI ? 2 : 4,
    name: "@shared/ui",
    // Reuse DOM workers with a fresh VM per component file.
    // Tailwind uses Node's registerHooks in the .ts suites, so keep those on native workers.
    projects: [
      {
        extends: true,
        test: { include: ["src/**/*.test.tsx"], name: "@shared/ui:components", pool: "vmForks" },
      },
      {
        extends: true,
        test: { include: ["src/**/*.test.ts"], name: "@shared/ui:node", pool: "forks" },
      },
    ],
    setupFiles: ["./vitest.setup.ts"],
    testTimeout: 30000,
  },
});
