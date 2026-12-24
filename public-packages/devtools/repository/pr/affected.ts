import { spawnSync } from "node:child_process";
import { existsSync, lstatSync } from "node:fs";
import { relative, resolve } from "node:path";

import { Option } from "commander";

import { defaultDocPaths, discoverDocs } from "../../checks/links/discover.ts";
import { affectedLinkSources } from "../../checks/links/markdown-links.ts";
import { repoRoot } from "../../shared/repository/repository.ts";
import { pullRequestBase } from "./base.ts";

function tryGit(...args: string[]): string | undefined {
  const result = spawnSync("git", args, {
    cwd: repoRoot,
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
  return result.status === 0 ? result.stdout : undefined;
}

export function resolveCommit(ref: string) {
  return tryGit("rev-parse", "--verify", "--end-of-options", `${ref}^{commit}`)?.trim();
}

export function mergeBase(ref: string) {
  const commit = resolveCommit(ref);
  return commit ? tryGit("merge-base", "HEAD", commit)?.trim() : undefined;
}

/** CLI arguments take precedence over the shared base supplied to Turbo by the PR runner. */
export function baseOption() {
  return new Option("--base <ref>", "Base ref for changed files").env("TURBO_SCM_BASE");
}

export function comparisonBase(ref?: string) {
  return mergeBase(ref || pullRequestBase().ref);
}

/** List committed, pending and untracked changes. Undefined means the base is unknown. */
export function changedPaths(ref?: string, fallback?: string): string[] | undefined {
  const base = comparisonBase(ref) ?? fallback;
  if (!base) return;
  // Disabling rename detection lists the removed path and the added path.
  const tracked = tryGit("diff", "--name-only", "--no-renames", "-z", base, "--");
  const untracked = tryGit("ls-files", "--others", "--exclude-standard", "-z");
  if (tracked === undefined || untracked === undefined) return;
  return [...new Set((tracked + untracked).split("\0").filter(Boolean))];
}

export function regularFiles(paths: string[]) {
  return paths.filter((path) =>
    lstatSync(resolve(repoRoot, path), { throwIfNoEntry: false })?.isFile(),
  );
}

/** Undefined means every document needs a check. */
export function affectedDocs(ref?: string): string[] | undefined {
  const paths = changedPaths(ref);
  if (paths?.some((path) => path.endsWith(".markdownlint-cli2.jsonc"))) return;
  return paths?.filter((path) => /\.mdx?$/i.test(path) && existsSync(resolve(repoRoot, path)));
}

/** Include unchanged guides that link to a changed or removed file. */
export function affectedLinks(ref?: string): string[] | undefined {
  const paths = changedPaths(ref);
  if (!paths) return;
  const exists = (path: string) => existsSync(resolve(repoRoot, path));
  const isGuide = (path: string) => /\.(mdx?|skill)$/i.test(path);
  const links = paths.filter((path) => isGuide(path) && exists(path));
  const targets = paths.filter((path) => isGuide(path) || !exists(path));
  if (targets.length) {
    const guides = discoverDocs(repoRoot, defaultDocPaths(repoRoot));
    for (const file of affectedLinkSources(guides, repoRoot, targets)) {
      links.push(relative(repoRoot, file));
    }
  }
  return [...new Set(links)];
}
