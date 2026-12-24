import { defineConfig } from "vitest/config";

import {
  type ConfigOptions,
  oxc,
  sharedTestOptions,
  sourceFilesPlugin,
  workspaceAliases,
} from "./shared.ts";

/** React packages. Every file runs in jsdom; a file can pin `node` with a pragma. */
export function defineReactConfig(options: ConfigOptions = {}) {
  return defineConfig({
    oxc,
    plugins: [sourceFilesPlugin],
    resolve: { alias: workspaceAliases, tsconfigPaths: true },
    test: { ...sharedTestOptions(options, "vmThreads"), environment: "jsdom" },
  });
}
