import { defineConfig } from "tsdown";

// Each module stays a separate file: the CLI runs commands by path and the packed templates sit beside them.
export default defineConfig({
  clean: false, // mystudio/pack/pack-templates.ts clears dist and copies assets before this build.
  deps: { neverBundle: [/^@mystudio\//, /^@internal\//] },
  dts: true,
  entry: [
    "**/*.ts",
    "!**/*.test.ts",
    "!**/vitest.config.ts",
    "!tsdown.config.ts",
    "!dist/**",
    "!node_modules/**",
    "!mystudio/**",
    "!testing/**",
    "!agents/skills/fixture.ts",
  ],
  format: ["esm"],
  outDir: "dist",
  outExtensions: () => ({ dts: ".d.ts", js: ".js" }),
  platform: "node",
  unbundle: true,
});
