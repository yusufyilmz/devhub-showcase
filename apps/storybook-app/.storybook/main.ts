import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import type { StorybookConfig } from "@storybook/react-vite";

import { withSectionLibrary } from "./legacy/section-library-indexer.ts";
import { previewStylesheet, storyGlobs, usesLegacyUI } from "./story-scope.ts";
import { skipExtraSnapshots } from "./tooling/chromatic-default-stories.ts";
import { getMonorepoAliases } from "./tooling/monorepo-aliases.ts";

const storybookDir = fileURLToPath(new URL("./", import.meta.url));
const studioDir = fileURLToPath(new URL("../../my-dev-studio/", import.meta.url));
const artworkDir = fileURLToPath(
  new URL("../../../packages/ui/src/assets/artwork", import.meta.url),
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
  "apps-my-dev-studio-views-pageforge-site-builder--pages",
  "apps-my-dev-studio-views-pageforge-site-builder--page-editor",
  "apps-my-dev-studio-views-pageforge-site-builder--section-editor",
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
  experimental_indexers: usesLegacyUI(scope) ? withSectionLibrary : undefined,
  framework: getAbsolutePath("@storybook/react-vite"),
  previewAnnotations: usesLegacyUI(scope) ? [`${storybookDir}legacy/providers.tsx`] : [],
  staticDirs: [
    { from: "../../../packages/ui/src/assets/examples", to: "/examples" },
    { from: artworkDir, to: "/artwork" },
  ],
  stories: storyGlobs(scope),
  storySorts: [(a, b) => guideRank(a.id) - guideRank(b.id)],
  async viteFinal(config) {
    config.cacheDir = usesLegacyUI(scope)
      ? "node_modules/.vite/storybook-old"
      : "node_modules/.vite/storybook-ui";
    config.resolve ??= {};
    const alias = config.resolve.alias;
    const existing = Array.isArray(alias)
      ? alias
      : Object.entries(alias ?? {}).flatMap(([find, replacement]) =>
          typeof replacement === "string" ? [{ find, replacement }] : [],
        );
    config.resolve.alias = [
      {
        find: "storybook-scope.css",
        replacement: fileURLToPath(new URL(previewStylesheet(scope), import.meta.url)),
      },
      // Let Vite bundle CSS artwork URLs for builds hosted under a subpath.
      { find: "/artwork", replacement: artworkDir },
      ...existing,
      ...getMonorepoAliases(),
      // Studio stories use the app's tsconfig paths (apps/my-dev-studio/tsconfig.json).
      { find: /^@\/components\//, replacement: `${studioDir}src/components/` },
      { find: /^@\/features\//, replacement: `${studioDir}src/features/` },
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
