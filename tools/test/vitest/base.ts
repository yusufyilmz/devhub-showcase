import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

/** Repository root, resolved from this file so configs work from any cwd. */
export const repoRoot = fileURLToPath(new URL("../../../", import.meta.url));

/** Shared DOM matchers and shims. Loads only when `window` exists, so node tests skip it. */
export const testSetupFile = path.join(repoRoot, "tools/test/support/vitest-setup.ts");

const packageFolders = [
  "assistant",
  "auth",
  "billing",
  "calendar",
  "config",
  "env",
  "i18n",
  "lib",
  "notifications",
  "runtime",
  "ui",
  "utils",
] as const;

function exportAliases(folder: string) {
  const metadata = JSON.parse(
    readFileSync(path.join(repoRoot, "packages", folder, "package.json"), "utf8"),
  ) as {
    name: string;
    exports: Record<string, string | { default?: string; import?: string }>;
  };

  return Object.entries(metadata.exports).flatMap(([key, target]) => {
    const resolved = typeof target === "string" ? target : (target.import ?? target.default);

    if (!resolved) return [];

    const publicPath = key === "." ? metadata.name : `${metadata.name}/${key.slice(2)}`;

    const escaped = publicPath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace("\\*", "(.+)");

    return [
      {
        find: new RegExp(`^${escaped}$`),
        replacement: path.join(repoRoot, "packages", folder, resolved).replace("*", "$1"),
      },
    ];
  });
}

/** Options shared by every package, app and tool Vitest project. */
export const baseConfig = defineConfig({
  // Fast JSX transformation using Oxc.
  oxc: {
    jsx: {
      runtime: "automatic",
    },
  },

  plugins: [
    {
      load(id) {
        if (id.endsWith(".hbs")) {
          return `export default ${JSON.stringify(readFileSync(id, "utf8"))}`;
        }

        if (id.endsWith(".css")) {
          return "";
        }

        return null;
      },
      name: "cv-handlebars-source",
    },
  ],

  resolve: {
    alias: [
      {
        find: "@fixtures",
        replacement: path.join(repoRoot, "tools/test/fixtures"),
      },
      {
        find: "next/font/google",
        replacement: path.join(repoRoot, "tools/test/mocks/next-font-google.ts"),
      },
      {
        find: "next/font/local",
        replacement: path.join(repoRoot, "tools/test/mocks/next-font-local.ts"),
      },
      {
        find: "@/app",
        replacement: path.join(repoRoot, "apps/my-dev-studio/app"),
      },

      ...packageFolders.flatMap(exportAliases),
    ],
    tsconfigPaths: true,
  },

  test: {
    hookTimeout: 30_000,
    testTimeout: 30_000,
  },
});
