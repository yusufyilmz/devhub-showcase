import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    environment: "node",
    include: ["**/*.test.ts"],
    maxWorkers: process.env.CI ? 2 : 4,
    name: "@mydevstudio/dev-tools",
    // The CLI fixtures launch multiple Node and Git processes alongside other Turbo suites.
    testTimeout: 30_000,
  },
});
