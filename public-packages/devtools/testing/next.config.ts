import path from "node:path";

import { defineConfig } from "vitest/config";

import {
  type ConfigOptions,
  devtoolsRoot,
  oxc,
  sharedTestOptions,
  sourceFilesPlugin,
  workspaceAliases,
} from "./shared.ts";

/**
 * Next.js apps. Routes and actions run in Node; component files opt into jsdom with a
 * `@vitest-environment` pragma. `next/font` loaders are replaced with mocks.
 */
export function defineNextConfig(options: ConfigOptions = {}) {
  return defineConfig({
    oxc,
    plugins: [sourceFilesPlugin],
    resolve: {
      alias: [
        {
          find: "next/font/google",
          replacement: path.join(devtoolsRoot, "testing/mocks/next-font-google.ts"),
        },
        {
          find: "next/font/local",
          replacement: path.join(devtoolsRoot, "testing/mocks/next-font-local.ts"),
        },
        ...workspaceAliases,
      ],
      tsconfigPaths: true,
    },
    test: { ...sharedTestOptions(options, "vmForks"), environment: "node" },
  });
}
