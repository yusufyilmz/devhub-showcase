import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["**/*.test.ts"],
    pool: "vmThreads",
    root: import.meta.dirname,
  },
});
