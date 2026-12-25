import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import type { StorybookConfig } from "@storybook/react-vite";

import { storyGlobs } from "./story-scope.ts";
import { skipExtraSnapshots } from "./tooling/chromatic-default-stories.ts";
import { getMonorepoAliases } from "./tooling/monorepo-aliases.ts";

const storybookDir = fileURLToPath(new URL("./", import.meta.url));
const studioDir = fileURLToPath(new URL("../../devstudio/", import.meta.url));
const artworkDir = fileURLToPath(
  new URL("../../../public-packages/ui/src/assets/artwork", import.meta.url),
);
const nextFontGoogle = `${storybookDir}next/next-font-google.ts`;
const nextImage = `${storybookDir}next/next-image.tsx`;
const nextLink = `${storybookDir}next/next-link.tsx`;
const nextNavigation = `${storybookDir}next/next-navigation.ts`;
const scope = process.env.STORYBOOK_SCOPE;
const visualTests = scope === "ui";
const guideOrder = [
  "storybook-welcome--welcome",
  "storybook-foundations--overview",
  "storybook-foundations--colors",
  "storybook-foundations--geometry",
  "storybook-foundations--visual-effects",
  "storybook-foundations--motion",
  "storybook-foundations--themes",
  "pageforge-start-here--start-here",
  "apps-mystudio-views-pageforge-site-builder--pages",
  "apps-mystudio-views-pageforge-site-builder--page-editor",
  "apps-mystudio-views-pageforge-site-builder--section-editor",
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
  framework: getAbsolutePath("@storybook/react-vite"),
  previewAnnotations: scope === "combined" ? [`${storybookDir}providers.tsx`] : [],
  staticDirs: [
    { from: "../../../public-packages/ui/src/assets/examples", to: "/examples" },
    { from: artworkDir, to: "/artwork" },
  ],
  stories: storyGlobs(scope),
  storySorts: [
    (a, b) =>
      guideRank(a.id) - guideRank(b.id) || a.id.localeCompare(b.id, undefined, { numeric: true }),
  ],
  async viteFinal(config) {
    config.cacheDir =
      scope === "combined"
        ? "node_modules/.vite/storybook-combined"
        : "node_modules/.vite/storybook-ui";
    config.resolve ??= {};
    const alias = config.resolve.alias;
    const existing = Array.isArray(alias)
      ? alias
      : Object.entries(alias ?? {}).flatMap(([find, replacement]) =>
          typeof replacement === "string" ? [{ find, replacement }] : [],
        );
    config.resolve.alias = [
      // Let Vite bundle CSS artwork URLs for builds hosted under a subpath.
      { find: "/artwork", replacement: artworkDir },
      ...existing,
      ...getMonorepoAliases(),
      // Studio stories use the app's tsconfig paths (apps/devstudio/tsconfig.json).
      { find: /^@\/features\//, replacement: `${studioDir}src/features/` },
      { find: /^@\/i18n\//, replacement: `${studioDir}src/i18n/` },
      { find: /^@\/layout\//, replacement: `${studioDir}src/layout/` },
      { find: /^@\/lib\//, replacement: `${studioDir}src/lib/` },
      { find: "@/env", replacement: `${studioDir}src/lib/env.ts` },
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
