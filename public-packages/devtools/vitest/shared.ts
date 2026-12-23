import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** A Vite alias entry. Kept local so devtools needs no direct `vite` dependency. */
type Alias = { find: RegExp | string; replacement: string };

/** Repository root, resolved from this file so configs work from any cwd. */
export const repoRoot = fileURLToPath(new URL("../../../", import.meta.url));

/** The devtools package folder, which holds the setup file and framework mocks. */
export const devtoolsRoot = fileURLToPath(new URL("../", import.meta.url));

// Turbo runs several workspaces at once. Keep the cap aligned with UI and devtools
// so the root Vitest run can schedule them in the same sequence group.
export const maxWorkers = process.env.CI ? 2 : 4;

/** JSX through Oxc. Faster than the React plugin and enough for tests. */
export const oxc = { jsx: { runtime: "automatic" } } as const;

/** Loads `.hbs` templates as strings and ignores CSS imports. */
export const sourceFilesPlugin = {
  load(id: string) {
    if (id.endsWith(".hbs")) return `export default ${JSON.stringify(readFileSync(id, "utf8"))}`;
    if (id.endsWith(".css")) return "";
    return null;
  },
  name: "test-source-files",
};

function exportAliases(folder: string, parent = "packages"): Alias[] {
  const metadata = JSON.parse(
    readFileSync(path.join(repoRoot, parent, folder, "package.json"), "utf8"),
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
        replacement: path.join(repoRoot, parent, folder, resolved).replace("*", "$1"),
      },
    ];
  });
}

/** Points workspace package imports at their source, so tests need no build. */
export const workspaceAliases: Alias[] = [
  ...["assistant", "config", "lib", "runtime", "types", "utils"].flatMap((folder) =>
    exportAliases(folder),
  ),
  ...exportAliases("services", "public-packages"),
  ...exportAliases("ui", "public-packages"),
];

type Pool = "forks" | "threads" | "vmForks" | "vmThreads";

export interface ConfigOptions {
  /** Extra exclude globs, such as database tests that run in their own project. */
  exclude?: string[];
  /** Vitest project name. Defaults to the package name. */
  name?: string;
  /**
   * Files that need native Node hooks such as `registerHooks`, which VM pools lack. They run in
   * their own `forks` project and the rest keep `pool`.
   */
  nativeFiles?: string[];
  /**
   * Worker pool. `vmThreads` gives each file a fresh VM context in a reused process, which is much
   * faster for module-heavy suites.
   */
  pool?: Pool;
}

// Only `*.test.*` files; Playwright `*.spec.*` files live beside them.
const testFiles = ["**/*.test.{ts,tsx}"];

/** Test options every package and app shares, with the config's default pool. */
export function sharedTestOptions(
  { exclude = [], name, nativeFiles = [], pool }: ConfigOptions,
  defaultPool: Pool,
) {
  const files = nativeFiles.length
    ? {
        projects: [
          {
            extends: true,
            test: {
              exclude: nativeFiles,
              include: testFiles,
              name: `${name ?? "tests"}:vm`,
              pool: pool ?? defaultPool,
            },
          },
          {
            extends: true,
            test: {
              include: nativeFiles,
              name: `${name ?? "tests"}:native`,
              pool: "forks" as const,
            },
          },
        ],
      }
    : { include: testFiles, pool: pool ?? defaultPool };

  return {
    ...files,
    exclude: ["**/.next/**", "**/dist/**", "**/node_modules/**", ...exclude],
    hookTimeout: 30_000,
    maxWorkers,
    // DOM matchers and shims; they load only when `window` exists.
    setupFiles: [path.join(devtoolsRoot, "vitest/setup.ts")],
    testTimeout: 30_000,
    ...(name ? { name } : {}),
  };
}
