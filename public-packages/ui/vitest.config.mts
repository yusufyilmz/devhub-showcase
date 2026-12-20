import { defineConfig } from "vitest/config";

export default defineConfig({
  oxc: { jsx: { runtime: "automatic" } },
  test: {
    environment: "node",
    hookTimeout: 30000,
    maxWorkers: process.env.CI ? 2 : 4,
    name: "@mydevstudio/ui",
    // Reuse DOM workers with a fresh VM per component file.
    // Tailwind uses Node's registerHooks in the .ts suites, so keep those on native workers.
    projects: [
      {
        extends: true,
        test: {
          include: ["src/**/*.test.tsx"],
          name: "@mydevstudio/ui:components",
          pool: "vmForks",
        },
      },
      {
        extends: true,
        test: { include: ["src/**/*.test.ts"], name: "@mydevstudio/ui:node", pool: "forks" },
      },
    ],
    setupFiles: ["./vitest.setup.ts"],
    testTimeout: 30000,
  },
});
