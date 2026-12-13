import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, realpathSync, rmSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { parseArgs } from "node:util";

import { workspacePackageDirs } from "../checks/depcheck-workspaces.ts";

// Only match at workspace boundaries. Source trees can contain reports and screenshot baselines.
const outputs = [
  ".cache",
  ".next",
  ".nyc_output",
  ".playwright-mcp",
  ".vite",
  ".vitest",
  "node_modules/.cache",
  "node_modules/.vite",
  "node_modules/.vite-temp",
  "node_modules/.vitest-cache",
  "build",
  "dist",
  "out",
  "storybook-static",
  "build-storybook.log",
  "debug-storybook.log",
  "coverage",
  "coverage-final.json",
  "test-coverage",
  "reports",
  "screenshots",
  "test-results",
  "playwright-report",
  "blob-report",
  "all-blob-reports",
  "e2e-results.json",
  "visual-results.json",
];

function artifacts(directory: string, root: string) {
  // Root .turbo can also hold the project's remote cache configuration.
  const turbo = directory === root ? [".turbo/cache", ".turbo/runs"] : [".turbo"];
  const names = [...outputs, ...turbo];
  for (const name of readdirSync(directory)) {
    if (name.endsWith(".tsbuildinfo") || /^visual-report(-attempt-\d+)?\.html$/.test(name)) {
      names.push(name);
    }
  }
  const tmp = join(directory, "node_modules/.tmp");
  if (existsSync(tmp) && realpathSync(tmp) === tmp) {
    for (const name of readdirSync(tmp)) {
      if (name.endsWith(".tsbuildinfo")) names.push(join("node_modules/.tmp", name));
    }
  }
  return names
    .map((name) => join(directory, name))
    .filter((path) => existsSync(path) && realpathSync(path) === path)
    .map((path) => relative(root, path));
}

export function clean(directory: string, args: string[]) {
  const { values } = parseArgs({
    args: args.filter((arg) => arg !== "--"),
    options: { "dry-run": { type: "boolean" } },
  });
  const root = realpathSync(directory);
  const paths = [root, ...workspacePackageDirs(root)]
    .filter((path) => realpathSync(path) === path)
    .flatMap((path) => artifacts(path, root));
  if (!paths.length) return paths;

  const tracked = execFileSync("git", ["--literal-pathspecs", "ls-files", "--", ...paths], {
    cwd: root,
    encoding: "utf8",
  });
  if (tracked)
    throw new Error(`Cleanup stopped. Found tracked files in generated output:\n${tracked}`);
  if (!values["dry-run"]) {
    for (const path of paths) rmSync(join(root, path), { force: true, recursive: true });
  }
  return paths;
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const paths = clean(resolve(import.meta.dirname, "../../.."), args);
  console.log(`${args.includes("--dry-run") ? "Would remove" : "Removed"} ${paths.length} paths`);
  for (const path of paths) console.log(path);
}
