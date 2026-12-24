import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, realpathSync, rmSync } from "node:fs";
import { join, relative, sep } from "node:path";

import { Command } from "commander";

import { repoRoot, workspacePackageDirs } from "../../shared/repository/repository.ts";

type Group = "builds" | "artifacts" | "cache" | "dependencies";

type CleanOptions = {
  all?: boolean;
  artifacts?: boolean;
  cache?: boolean;
  dependencies?: boolean;
  dryRun?: boolean;
};

// Match only workspace-level outputs.
// Source folders can also be named build or coverage.
const outputs: Record<Group, string[]> = {
  artifacts: [
    ".nyc_output",
    ".playwright-mcp",
    "all-blob-reports",
    "blob-report",
    "build-storybook.log",
    "coverage",
    "coverage-final.json",
    "debug-storybook.log",
    "e2e-results.json",
    "playwright-report",
    "reports",
    "screenshots",
    "test-coverage",
    "test-results",
    "uitests/screenshots",
    "uitests/test-results",
    "visual-results.json",
  ],
  builds: [".next", "build", "dist", "out", "storybook-static"],
  cache: [
    ".cache",
    ".next/cache",
    ".next/dev/cache",
    ".storybook-cache",
    ".vite",
    ".vitest",
    "node_modules/.cache",
    "node_modules/.vite",
    "node_modules/.vite-temp",
    "node_modules/.vitest-cache",
  ],
  dependencies: ["node_modules"],
};

const patterns: Record<Group, { directory: string; name: RegExp }[]> = {
  artifacts: [
    {
      directory: "",
      name: /^visual-report(-attempt-\d+)?\.html$/,
    },
  ],
  // Build info that outlives its output makes TypeScript
  // skip the next build.
  builds: [
    { directory: "", name: /\.tsbuildinfo$/ },
    { directory: "node_modules/.tmp", name: /\.tsbuildinfo$/ },
  ],
  cache: [],
  dependencies: [],
};

function isOwnPath(path: string) {
  return existsSync(path) && realpathSync(path) === path;
}

function generatedPaths(directory: string, root: string, groups: Group[]) {
  const names = groups.flatMap((group) => [
    ...outputs[group],
    ...patterns[group].flatMap(({ directory: parent, name }) => {
      const path = join(directory, parent);

      if (!isOwnPath(path)) return [];

      return readdirSync(path)
        .filter((entry) => name.test(entry))
        .map((entry) => join(parent, entry));
    }),
  ]);

  if (groups.includes("cache")) {
    names.push(...turboCache(directory, root));
  }

  return names
    .map((name) => join(directory, name))
    .filter(isOwnPath)
    .map((path) => relative(root, path));
}

function turboCache(directory: string, root: string) {
  const turbo = join(directory, ".turbo");

  if (directory !== root) return [".turbo"];
  if (!isOwnPath(turbo)) return [];

  // Root .turbo can also hold the project's
  // remote cache configuration.
  return readdirSync(turbo)
    .filter((entry) => /^(cache|runs|turbo-.*\.log)$/.test(entry))
    .map((entry) => join(".turbo", entry));
}

function selectedGroups({ all, artifacts, cache, dependencies }: CleanOptions): Group[] {
  if (all) {
    return ["builds", "artifacts", "cache", "dependencies"];
  }

  const groups: Group[] = [];

  if (artifacts) groups.push("artifacts");
  if (cache) groups.push("cache");
  if (dependencies) groups.push("dependencies");

  return groups.length ? groups : ["builds"];
}

export function clean(directory: string, options: CleanOptions) {
  const { all = false, dryRun = false } = options;
  const root = realpathSync(directory);
  const groups = selectedGroups(options);

  const found = [
    ...new Set(
      [...new Set([root, ...workspacePackageDirs(root)])].flatMap((path) =>
        generatedPaths(path, root, groups),
      ),
    ),
  ];

  // Avoid deleting nested paths separately when their
  // parent directory is already scheduled for removal.
  const candidates = found.filter(
    (path) => !found.some((parent) => path.startsWith(`${parent}${sep}`)),
  );

  if (!candidates.length) return [];

  const tracked = execFileSync(
    "git",
    ["--literal-pathspecs", "ls-files", "-z", "--", ...candidates],
    {
      cwd: root,
      encoding: "utf8",
    },
  )
    .split("\0")
    .filter(Boolean);

  if (all && tracked.length) {
    throw new Error(
      `Cleanup stopped. Found tracked files in generated output:\n${tracked.join("\n")}`,
    );
  }

  const paths = candidates.filter((path) => {
    const key = path.split(sep).join("/");

    if (!tracked.some((file) => file === key || file.startsWith(`${key}/`))) {
      return true;
    }

    console.warn(`Skipped tracked content: ${path}`);

    return false;
  });

  if (!dryRun) {
    for (const path of paths) {
      rmSync(join(root, path), {
        force: true,
        recursive: true,
      });
    }
  }

  return paths;
}

if (import.meta.main) {
  new Command("devtools clean")
    .description("Remove build output. Add flags to clean other generated files or dependencies")
    .option("--artifacts", "Remove test results, coverage, reports and screenshots")
    .option("--cache", "Remove tool caches, including Next.js, Storybook, Vite and Turbo")
    .option("--dependencies", "Remove root and workspace node_modules")
    .option("--all", "Remove builds, artifacts, caches and dependencies; stop if any are tracked")
    .option("--dry-run", "List the paths without deleting them")
    .action((options: CleanOptions) => {
      const paths = clean(repoRoot, options);

      console.log(`${options.dryRun ? "Would remove" : "Removed"} ${paths.length} paths`);

      for (const path of paths) {
        console.log(path);
      }
    })
    .parse();
}
