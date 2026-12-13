import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const dryRun = process.argv.includes("--dry-run");

const artifacts = [
  ".turbo",
  ".next",
  ".cache",
  ".vite",
  ".vitest",
  ".storybook-cache",
  ".nyc_output",
  ".playwright-mcp",
  "dist",
  "build",
  "out",
  "coverage",
  "test-coverage",
  "test-results",
  "playwright-report",
  "blob-report",
  "storybook-static",
  "reports",
  "screenshots",
  "coverage-final.json",
  "debug-storybook.log",
  "node_modules/.cache",
  "node_modules/.vite",
  "node_modules/.vite-temp",
  "uitests/test-results",
  "uitests/screenshots",
];

const workspaces = ["."];

for (const group of ["apps", "packages", "tools"]) {
  if (!existsSync(group)) continue;

  for (const entry of readdirSync(group, {
    withFileTypes: true,
  })) {
    if (entry.isDirectory()) {
      workspaces.push(join(group, entry.name));
    }
  }
}

const tracked = execFileSync("git", ["ls-files", "-z"], {
  encoding: "utf8",
})
  .split("\0")
  .filter(Boolean);

function remove(path) {
  if (!existsSync(path)) return;

  // Never delete tracked files or their directories.
  if (tracked.some((file) => file === path || file.startsWith(`${path}/`))) {
    console.warn(`Skipped tracked content: ${path}`);
    return;
  }

  console.log(`${dryRun ? "Would remove" : "Removing"}: ${path}`);

  if (!dryRun) {
    rmSync(path, { force: true, recursive: true });
  }
}

for (const workspace of workspaces) {
  for (const artifact of artifacts) {
    remove(join(workspace, artifact));
  }

  for (const file of readdirSync(workspace)) {
    if (file.endsWith(".tsbuildinfo")) {
      remove(join(workspace, file));
    }
  }
}

console.log(dryRun ? "Preview complete." : "Cleanup complete.");
