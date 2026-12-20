import { spawnSync } from "node:child_process";
import { existsSync, lstatSync } from "node:fs";
import { relative, resolve } from "node:path";

import { defaultDocPaths, discoverDocs } from "../links/discover.ts";
import { affectedLinkSources } from "../links/markdown-links.ts";
import { repoRoot } from "../shared/repository.ts";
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

/** The runners set TURBO_SCM_BASE. Otherwise compare with the branch that pull requests target. */
export function comparisonBase() {
  return mergeBase(process.env.TURBO_SCM_BASE || pullRequestBase().ref);
}

/** List committed, pending and untracked changes. Undefined means the base is unknown. */
export function changedPaths(base = comparisonBase()): string[] | undefined {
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
export function affectedDocs(paths = changedPaths()): string[] | undefined {
  if (paths?.some((path) => path.endsWith(".markdownlint-cli2.jsonc"))) return;
  return paths?.filter((path) => /\.mdx?$/i.test(path) && existsSync(resolve(repoRoot, path)));
}

/** Include unchanged guides that link to a changed or removed file. */
export function affectedLinks(paths = changedPaths()): string[] | undefined {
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
