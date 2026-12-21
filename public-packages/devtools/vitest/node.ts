import { defineConfig, mergeConfig } from "vitest/config";

import { baseConfig, testSetupFile } from "./base.ts";

export interface PackageConfigOptions {
  /** Extra exclude globs, such as database tests that run in their own project. */
  exclude?: string[];
  /** Vitest project name. Defaults to the package name. */
  name?: string;
}

// Turbo runs several workspaces at once. Keep the cap aligned with UI and devtools
// so the root Vitest run can schedule all three in the same sequence group.
export const maxWorkers = process.env.CI ? 2 : 4;

/** Unit tests in the Node environment. Opt into jsdom per file with a pragma or use defineReactConfig. */
export function defineNodeConfig({ exclude = [], name }: PackageConfigOptions = {}) {
  return mergeConfig(
    baseConfig,
    defineConfig({
      test: {
        environment: "node",
        exclude: ["**/.next/**", "**/dist/**", "**/node_modules/**", ...exclude],
        fileParallelism: true,
        // Only `*.test.*` files; Playwright `*.spec.*` files live beside them.
        include: ["**/*.test.{ts,tsx}"],
        isolate: true,
        maxWorkers,
        pool: "threads",
        setupFiles: [testSetupFile],
        ...(name ? { name } : {}),
      },
    }),
  );
}
