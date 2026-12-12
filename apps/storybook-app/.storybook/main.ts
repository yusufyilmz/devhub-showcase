import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import type { StorybookConfig } from "@storybook/react-vite";

import { skipExtraSnapshots } from "./chromatic-default-stories.ts";
import { getMonorepoAliases } from "./monorepo-aliases.ts";
import { withSectionLibrary } from "./section-library-indexer.ts";

const storybookDir = fileURLToPath(new URL("./", import.meta.url));
const studioDir = fileURLToPath(new URL("../../my-dev-studio/", import.meta.url));
const nextFontGoogle = `${storybookDir}next-font-google.ts`;
const nextImage = `${storybookDir}next-image.tsx`;
const nextLink = `${storybookDir}next-link.tsx`;
const nextNavigation = `${storybookDir}next-navigation.ts`;
const visualTests = process.env.STORYBOOK_SCOPE === "ui";
const guideOrder = [
  "storybook-guide-welcome--welcome",
  "storybook-guide-foundations--overview",
  "storybook-guide-foundations--colors",
  "storybook-guide-foundations--geometry",
  "storybook-guide-foundations--visual-effects",
  "storybook-guide-foundations--motion",
  "storybook-guide-foundations--themes",
];

function guideRank(id: string) {
  const index = guideOrder.indexOf(id);
  return index < 0 ? guideOrder.length : index;
}

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that use Yarn PnP or are set up within a monorepo.
 */
function getAbsolutePath(value: string) {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
const config: StorybookConfig = {
  addons: [
    getAbsolutePath("@chromatic-com/storybook"),
    getAbsolutePath("@storybook/addon-vitest"),
    getAbsolutePath("@storybook/addon-a11y"),
  ],
  experimental_indexers: withSectionLibrary,
  framework: getAbsolutePath("@storybook/react-vite"),
  staticDirs: [{ from: "../../my-dev-studio/public/examples", to: "/examples" }],
  // STORYBOOK_SCOPE=ui builds only the UI v2 stories, one snapshot each, for visual tests on CI.
  stories: visualTests
    ? ["../../../packages/ui/src/**/*.stories.@(js|jsx|mjs|ts|tsx)"]
    : [
        "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
        "../../../packages/**/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
        "../../../apps/my-dev-studio/views/**/*.stories.@(js|jsx|mjs|ts|tsx)",
      ],
  storySorts: [(a, b) => guideRank(a.id) - guideRank(b.id)],
  async viteFinal(config) {
    config.resolve ??= {};
    const alias = config.resolve.alias;
    const existing = Array.isArray(alias)
      ? alias
      : Object.entries(alias ?? {}).flatMap(([find, replacement]) =>
          typeof replacement === "string" ? [{ find, replacement }] : [],
        );
    config.resolve.alias = [
      ...existing,
      ...getMonorepoAliases(),
      // Studio view stories use the app's tsconfig paths (apps/my-dev-studio/tsconfig.json).
      { find: /^@\/views\//, replacement: `${studioDir}views/` },
      { find: /^@\/services\//, replacement: `${studioDir}services/` },
      { find: "next/font/google", replacement: nextFontGoogle },
      { find: "next/image", replacement: nextImage },
      { find: "next/link", replacement: nextLink },
      { find: "next/navigation", replacement: nextNavigation },
    ];
    config.define = {
      ...config.define,
      "process.env.NEXT_PUBLIC_API_URL": JSON.stringify("http://localhost:3000"),
      "process.env.NEXT_PUBLIC_PROJECT_URL": JSON.stringify("http://localhost:3000"),
    };
    if (visualTests) {
      config.plugins = [
        ...(config.plugins ?? []),
        {
          name: "chromatic-default-stories",
          transform: (code: string, id: string) =>
            id.endsWith(".stories.tsx") ? { code: skipExtraSnapshots(code), map: null } : null,
        },
      ];
    }
    return config;
  },
};
export default config;
