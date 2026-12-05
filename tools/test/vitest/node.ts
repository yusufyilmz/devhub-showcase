import { defineConfig, mergeConfig } from "vitest/config";

import { baseConfig, testSetupFile } from "./base";

export interface PackageConfigOptions {
  /** Extra exclude globs, such as database tests that run in their own project. */
  exclude?: string[];
  /** Vitest project name. Defaults to the package name. */
  name?: string;
}

/**
 * Worker cap for one package's test run. CI uses 2 workers; locally 6 measured fastest on
 * an 8-core machine (see the plan's P1.4 evidence).
 */
export const maxWorkers = process.env.CI ? 2 : 6;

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
