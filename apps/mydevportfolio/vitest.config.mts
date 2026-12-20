import { fileURLToPath } from "node:url";

import { defineNodeConfig } from "../../packages/test/vitest/node";

const config = defineNodeConfig({ name: "mydevportfolio" });
// Resolve this host before the Studio-specific alias in the shared test harness.
export default {
  ...config,
  resolve: {
    ...config.resolve,
    alias: [
      { find: "@", replacement: fileURLToPath(new URL("./src", import.meta.url)) },
      ...(Array.isArray(config.resolve?.alias) ? config.resolve.alias : []),
    ],
  },
};
