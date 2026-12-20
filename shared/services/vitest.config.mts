import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    hookTimeout: 30_000,
    include: ["src/**/*.test.{ts,tsx}"],
    maxWorkers: process.env.CI ? 2 : 4,
    name: "@mydevstudio/services",
    pool: "threads",
    testTimeout: 30_000,
  },
});
