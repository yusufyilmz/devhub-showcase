import { defineConfig } from "vitest/config";

export default defineConfig({
  oxc: { jsx: { runtime: "automatic" } },
  test: {
    environment: "node",
    hookTimeout: 30000,
    include: ["src/**/*.test.{ts,tsx}"],
    maxWorkers: process.env.CI ? 2 : 6,
    name: "@shared/ui",
    pool: "threads",
    setupFiles: ["./vitest.setup.ts"],
    testTimeout: 30000,
  },
});
