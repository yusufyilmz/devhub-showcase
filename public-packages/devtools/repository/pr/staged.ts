import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, matchesGlob, sep } from "node:path";

import { repoRoot } from "../../shared/repository/repository.ts";
import { readSettings } from "../../shared/settings.ts";

export function git(...args: string[]) {
  return execFileSync("git", args, {
    cwd: repoRoot,
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  });
}

// A rename can invalidate references to both the old and new names.
export function stagedPaths() {
  return git("diff", "--cached", "--name-only", "--no-renames", "-z", "--")
    .split("\0")
    .filter(Boolean);
}

export function dirty(includeStaged: boolean) {
  return includeStaged
    ? Boolean(git("status", "--porcelain", "-z"))
    : Boolean(
        git("diff", "--name-only", "-z") || git("ls-files", "--others", "--exclude-standard", "-z"),
      );
}

export function withIndex<T>(read: (directory: string) => T): T {
  if (!dirty(false)) return read(repoRoot);
  const snapshot = mkdtempSync(join(tmpdir(), "repository-index-"));
  try {
    git("checkout-index", "--all", `--prefix=${snapshot}${sep}`);
    return read(snapshot);
  } finally {
    rmSync(snapshot, { force: true, recursive: true });
  }
}

export function manifest(directory: string) {
  return JSON.parse(readFileSync(join(directory, "package.json"), "utf8"));
}

export function hasScript(directory: string, name: string) {
  return typeof manifest(directory).scripts?.[name] === "string";
}

// Only a known, wholly unrelated change may skip a generator.
export function guards(directory: string, paths: string[]) {
  const policy = readSettings(directory).staged;
  const needed = (skip?: string[]) =>
    !paths.length || paths.some((file) => !skip?.some((pattern) => matchesGlob(file, pattern)));
  return {
    agents: hasScript(directory, "agents") && needed(policy?.skipAgents),
    catalogs: hasScript(directory, "generate:catalogs") && needed(policy?.skipCatalogs),
  };
}
