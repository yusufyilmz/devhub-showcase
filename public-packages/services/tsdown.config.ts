import { defineLibraryConfig } from "@mystudio/devtools/tsdown";

// One output file per source module keeps each public subpath import working.
export default defineLibraryConfig({
  entry: ["src/**/*.ts", "!src/**/*.test.ts", "!src/**/*.spec.ts"],
  platform: "node",
  unbundle: true,
});
