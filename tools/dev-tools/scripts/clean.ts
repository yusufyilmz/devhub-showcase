import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, realpathSync, rmSync } from "node:fs";
import { join, relative, sep } from "node:path";

import { Command } from "commander";

import { repoRoot, workspacePackageDirs } from "../shared/repository.ts";

type CleanOptions = { all?: boolean; dryRun?: boolean };

// Match only workspace-level outputs. Source folders can also be named build or coverage.
const outputs = [
  ".cache",
  ".next",
  ".nyc_output",
  ".playwright-mcp",
  ".storybook-cache",
  ".vite",
  ".vitest",
  "node_modules/.cache",
  "node_modules/.vite",
  "node_modules/.vite-temp",
  "build",
  "dist",
  "out",
  "storybook-static",
  "debug-storybook.log",
  "coverage",
  "coverage-final.json",
  "test-coverage",
  "reports",
  "screenshots",
  "test-results",
  "playwright-report",
  "blob-report",
  "uitests/test-results",
  "uitests/screenshots",
];

const extraOutputs = [
  "node_modules/.vitest-cache",
  "build-storybook.log",
  "all-blob-reports",
  "e2e-results.json",
  "visual-results.json",
];

function artifacts(directory: string, root: string, all: boolean) {
  // Root .turbo can also hold the project's remote cache configuration.
  const turbo = directory === root ? [".turbo/cache", ".turbo/runs"] : [".turbo"];
  const names = [...outputs, ...turbo];
  if (all) names.push(...extraOutputs);
  for (const name of readdirSync(directory)) {
    if (
      name.endsWith(".tsbuildinfo") ||
      (all && /^visual-report(-attempt-\d+)?\.html$/.test(name))
    ) {
      names.push(name);
    }
  }
  const tmp = join(directory, "node_modules/.tmp");
  if (all && existsSync(tmp) && realpathSync(tmp) === tmp) {
    for (const name of readdirSync(tmp)) {
      if (name.endsWith(".tsbuildinfo")) names.push(join("node_modules/.tmp", name));
    }
  }
  return names
    .map((name) => join(directory, name))
    .filter((path) => existsSync(path) && realpathSync(path) === path)
    .map((path) => relative(root, path));
}

export function clean(directory: string, { all = false, dryRun = false }: CleanOptions) {
  const root = realpathSync(directory);
  const candidates = [...new Set([root, ...workspacePackageDirs(root)])].flatMap((path) =>
    artifacts(path, root, all),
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
  if (all && tracked.length)
    throw new Error(
      `Cleanup stopped. Found tracked files in generated output:\n${tracked.join("\n")}`,
    );
  const paths = candidates.filter((path) => {
    const key = path.split(sep).join("/");
    if (!tracked.some((file) => file === key || file.startsWith(`${key}/`))) return true;
    console.warn(`Skipped tracked content: ${path}`);
    return false;
  });
  if (!dryRun) {
    for (const path of paths) rmSync(join(root, path), { force: true, recursive: true });
  }
  return paths;
}

if (import.meta.main) {
  new Command("dev-tools clean")
    .description("Remove generated workspace artifacts while preserving tracked files")
    .option("--all", "Include extra test caches and reports, and stop if any output is tracked")
    .option("--dry-run", "List artifacts without deleting them")
    .action((options: CleanOptions) => {
      const paths = clean(repoRoot, options);
      console.log(`${options.dryRun ? "Would remove" : "Removed"} ${paths.length} paths`);
      for (const path of paths) console.log(path);
    })
    .parse();
}
