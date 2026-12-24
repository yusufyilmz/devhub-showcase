import { execFileSync } from "node:child_process";
import { existsSync, globSync, statSync } from "node:fs";
import { join, relative } from "node:path";

import { projectPath } from "../repository/project.ts";

const excluded = [
  "node_modules",
  ".git",
  "dist",
  "build",
  "coverage",
  ".next",
  ".turbo",
  "storybook-static",
];

/** Prefer Git's ignore rules. Installed clients may also be unpacked source trees. */
export function sourceFiles(root: string, paths: string[], includeUntracked = false) {
  if (existsSync(join(root, ".git"))) {
    const flags = includeUntracked ? ["--cached", "--others", "--exclude-standard"] : [];
    return execFileSync("git", ["ls-files", "-z", ...flags, "--", ...paths], {
      cwd: root,
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    })
      .split("\0")
      .filter(Boolean);
  }
  const patterns = paths.map((path) =>
    statSync(projectPath(root, path), { throwIfNoEntry: false })?.isDirectory()
      ? join(path, "**/*")
      : path,
  );
  return globSync(patterns, {
    cwd: root,
    exclude: excluded.map((folder) => `**/${folder}/**`),
    withFileTypes: true,
  })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(root, join(entry.parentPath, entry.name)));
}
