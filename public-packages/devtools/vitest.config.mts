import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    environment: "node",
    include: ["**/*.test.ts"],
    maxWorkers: process.env.CI ? 2 : 4,
    name: "@mydevstudio/devtools",
    // CLI fixtures spawn Node and Git processes; in a loaded full run they take ~4x longer than alone.
    testTimeout: 60_000,
  },
});
