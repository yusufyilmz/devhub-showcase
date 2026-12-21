import { defineConfig, mergeConfig } from "vitest/config";

import { defineNodeConfig, type PackageConfigOptions } from "./node.ts";

/** Unit tests in jsdom. Used by React packages and apps; files may still pin `node` with a pragma. */
export function defineReactConfig(options: PackageConfigOptions = {}) {
  return mergeConfig(
    defineNodeConfig(options),
    defineConfig({
      test: {
        environment: "jsdom",
      },
    }),
  );
}
