import { defineConfig } from "vitest/config";

import {
  type ConfigOptions,
  oxc,
  sharedTestOptions,
  sourceFilesPlugin,
  workspaceAliases,
} from "./shared.ts";

/** Packages that run in Node. A file can still opt into jsdom with a `@vitest-environment` pragma. */
export function defineNodeConfig(options: ConfigOptions = {}) {
  return defineConfig({
    oxc,
    plugins: [sourceFilesPlugin],
    resolve: { alias: workspaceAliases, tsconfigPaths: true },
    test: { ...sharedTestOptions(options, "vmThreads"), environment: "node" },
  });
}
