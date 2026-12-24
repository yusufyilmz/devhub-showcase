import { defineLibraryConfig } from "@mystudio/devtools/tsdown";

const excluded = [
  "!src/**/assets/**",
  "!src/**/story-helpers/**",
  "!src/**/__mocks__/**",
  "!src/**/__fixtures__/**",
  "!src/**/__test-utils__/**",
  "!src/**/__storybook__/**",
  "!src/**/*.{test,spec,stories,examples,fixtures,figma,mock,mocks}.*",
  "!src/**/{story-*,testing}.*",
];

// Each public module keeps its own file, so every package export path resolves after the build.
export default {
  ...defineLibraryConfig({
    entry: ["src/**/*.{ts,tsx}", ...excluded, "!src/**/*.d.ts"],
    platform: "browser",
    unbundle: true,
  }),
  copy: [
    { flatten: false, from: ["src/**/*.css", ...excluded], to: "dist" },
    { flatten: false, from: ["src/**/*.d.ts", ...excluded], to: "dist" },
  ],
};
