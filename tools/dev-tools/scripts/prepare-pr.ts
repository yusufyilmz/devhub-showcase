import { spawnSync } from "node:child_process";
import { lstatSync } from "node:fs";
import { resolve } from "node:path";

import { changedOwners, checkStagedSkills } from "../checks/skills/changes.ts";
import { repoRoot as root } from "../shared/repository.ts";
import { dirty, git, guards, hasAgentGuide, stagedPaths, withIndex } from "./staged.ts";

export interface Preparation {
  agents?: boolean;
  checkIndex: () => void;
  checkStaged?: () => ReturnType<typeof guards>;
  dirty: (includeStaged: boolean) => boolean;
  files: () => string[];
  needsSkillCheck?: () => boolean;
  requireClean?: boolean;
  run: (command: string, ...args: string[]) => void;
  staged?: boolean;
}

export function preparePr({
  agents,
  staged,
  requireClean,
  files,
  dirty,
  checkIndex,
  checkStaged,
  needsSkillCheck,
  run,
}: Preparation) {
  let catalogs = true;
  if (staged) {
    run("lint:staged");
    // Never regenerate from another change's unstaged inputs during a partial commit.
    if (dirty(false)) {
      checkIndex();
      return;
    }
    if (checkStaged) ({ agents, catalogs } = checkStaged());
  } else {
    const paths = files();
    for (let i = 0; i < paths.length; i += 100) {
      run(
        "exec",
        "biome",
        "check",
        "--write",
        "--linter-enabled=false",
        "--no-errors-on-unmatched",
        ...paths.slice(i, i + 100).map((path) => `./${path}`),
      );
    }
  }

  if (catalogs) {
    run("generate:catalogs");
    run("check:catalogs");
  }
  if (agents) run("cli:agents");
  if (staged && dirty(false)) {
    throw new Error(
      "Generated files changed. Review and stage the generated files, then retry the commit.",
    );
  }
  // pr:new follows --require-clean with verify, which already runs the full skill gate.
  if (!staged && !requireClean && needsSkillCheck?.()) run("check:skills");
  if (requireClean && dirty(true)) {
    throw new Error(
      "Review git status and commit the prepared changes before running pnpm pr:new again.",
    );
  }
}

function run(...args: string[]) {
  const result = spawnSync("pnpm", args, { cwd: root, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`pnpm ${args[0]} failed. Preparation stopped.`);
}

function comparisonBase() {
  const merge = spawnSync("git", ["merge-base", "origin/main", "HEAD"], {
    cwd: root,
    encoding: "utf8",
  });
  return merge.status === 0 ? merge.stdout.trim() : undefined;
}

// Disabling rename detection includes the removed path and the added path, even for symlinks.
function changes(base?: string) {
  const from = base ? [base] : [];
  const tracked = git("diff", "--name-only", "--no-renames", "-z", ...from, "--");
  const extra = git("ls-files", "--others", "--exclude-standard", "-z");
  return [...new Set((tracked + extra).split("\0").filter(Boolean))];
}

function changedFiles() {
  const base =
    comparisonBase() ??
    (spawnSync("git", ["rev-parse", "--verify", "HEAD"], { cwd: root }).status === 0
      ? "HEAD"
      : undefined);
  return changes(base).filter(
    (path) =>
      !path.endsWith("/CATALOG.md") &&
      lstatSync(resolve(root, path), { throwIfNoEntry: false })?.isFile(),
  );
}

function needsSkillCheck() {
  const base = comparisonBase();
  return !base || changedOwners(root, changes(base))?.size !== 0;
}

function checkStaged(directory = root) {
  const paths = stagedPaths();
  checkStagedSkills(directory, paths);
  return guards(directory, paths);
}

function checkIndex() {
  withIndex((snapshot) => {
    const selected = checkStaged(snapshot);
    if (selected.catalogs) run("check:catalogs", "--root", snapshot);
    if (selected.agents) run("cli:agents", "--check", "--root", snapshot);
  });
}

export function runPreparation({
  staged,
  requireClean,
}: Pick<Preparation, "staged" | "requireClean">) {
  preparePr({
    agents: !staged && hasAgentGuide(root),
    checkIndex,
    checkStaged,
    dirty,
    files: changedFiles,
    needsSkillCheck,
    requireClean,
    run,
    staged,
  });
}
