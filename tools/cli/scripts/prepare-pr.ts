import { execFileSync, spawnSync } from "node:child_process";
import { lstatSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const root = fileURLToPath(new URL("../../../", import.meta.url));

export interface Preparation {
  checkIndex: () => void;
  dirty: (includeStaged: boolean) => boolean;
  files: () => string[];
  requireClean?: boolean;
  run: (command: string, ...args: string[]) => void;
  staged?: boolean;
}

export function preparePr({ staged, requireClean, files, dirty, checkIndex, run }: Preparation) {
  if (staged) {
    run("lint:staged");
    // Never regenerate from another change's unstaged inputs during a partial commit.
    if (dirty(false)) {
      checkIndex();
      return;
    }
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

  run("generate:catalogs");
  run("check:catalogs");
  if (staged && dirty(false)) {
    throw new Error(
      "Catalogs changed. Review and stage the generated files, then retry the commit.",
    );
  }
  if (requireClean && dirty(true)) {
    throw new Error(
      "Review git status and commit the prepared changes before running pnpm pr:new again.",
    );
  }
}

function git(...args: string[]): string {
  return execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
}

function run(...args: string[]) {
  const result = spawnSync("pnpm", args, { cwd: root, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`pnpm ${args[0]} failed. Preparation stopped.`);
}

function changedFiles() {
  const merge = spawnSync("git", ["merge-base", "origin/main", "HEAD"], {
    cwd: root,
    encoding: "utf8",
  });
  const base = merge.status === 0 ? merge.stdout.trim() : "HEAD";
  const tracked = git("diff", "--name-only", "--diff-filter=ACMRT", "-z", base, "--");
  const added = git("ls-files", "--others", "--exclude-standard", "-z");
  return [...new Set((tracked + added).split("\0"))].filter(
    (path) =>
      path &&
      !path.endsWith("/CATALOG.md") &&
      lstatSync(resolve(root, path), { throwIfNoEntry: false })?.isFile(),
  );
}

function checkIndex() {
  const snapshot = mkdtempSync(join(tmpdir(), "devhub-catalogs-"));
  try {
    git("checkout-index", "--all", `--prefix=${snapshot}${sep}`);
    run("check:catalogs", "--root", snapshot);
  } finally {
    rmSync(snapshot, { force: true, recursive: true });
  }
}

function main() {
  const { values } = parseArgs({
    options: { "require-clean": { type: "boolean" }, staged: { type: "boolean" } },
  });
  if (values.staged && values["require-clean"])
    throw new Error("Choose either --staged or --require-clean.");
  preparePr({
    checkIndex,
    dirty: (includeStaged) =>
      includeStaged
        ? Boolean(git("status", "--porcelain", "-z"))
        : Boolean(
            git("diff", "--name-only", "-z") ||
              git("ls-files", "--others", "--exclude-standard", "-z"),
          ),
    files: changedFiles,
    requireClean: values["require-clean"],
    run,
    staged: values.staged,
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
