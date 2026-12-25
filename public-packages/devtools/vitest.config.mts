import path from "node:path";

import { defineConfig } from "vitest/config";

import { maxWorkers } from "./testing/shared.ts";

export default defineConfig({
  test: {
    env: {
      // CLI tests start many Node processes. They inherit this and reuse compiled modules.
      NODE_COMPILE_CACHE: path.join(import.meta.dirname, "node_modules/.cache/node-compile"),
    },
    environment: "node",
    include: ["**/*.test.ts"],
    maxWorkers,
    name: "@mystudio/devtools",
    pool: "threads",
    // CLI fixtures spawn Node and Git processes; in a loaded full run they take ~4x longer than alone.
    testTimeout: 60_000,
  },
});
