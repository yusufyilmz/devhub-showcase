import { readFileSync } from "node:fs";

import { Command } from "commander";

import { formatError } from "../../shared/helpers.ts";
import { mergeBase, resolveCommit } from "./affected.ts";
import { pullRequestBase } from "./base.ts";
import { runScripts } from "./scripts.ts";

const zeroSha = /^0+$/;

type ResolveRef = (ref: string) => string | undefined;

/** Git supplies the actual remote ref on stdin, even if the tracking ref is stale. */
export function selectPushBase(
  input: string,
  head: string,
  remote: string,
  mergeBase: ResolveRef,
  resolveCommit: ResolveRef,
  branch = "main",
): { base: string | undefined } | { skip: true } {
  const branches = input
    .trim()
    .split("\n")
    .map((line) => line.trim().split(/\s+/))
    .filter(
      ([, local, remoteRef]) =>
        remoteRef?.startsWith("refs/heads/") && local && !zeroSha.test(local),
    );
  if (branches.length === 0) return { skip: true };
  if (branches.some(([, local]) => local !== head)) {
    throw new Error(
      "Push branches from their checked-out commit so pre-push checks the correct code.",
    );
  }
  const bases = branches.map(([, , , previous]) => {
    if (!previous || zeroSha.test(previous)) return mergeBase(`refs/remotes/${remote}/${branch}`);
    // A force-push or missing history requires full checks, not a narrower diff.
    const commit = resolveCommit(previous);
    return commit && mergeBase(commit) === commit ? commit : undefined;
  });
  const first = bases[0];
  return { base: bases.every((base) => base === first) ? first : undefined };
}

type PrepushOptions = { base?: string; dryRun?: boolean; hook?: string };

export function prepush(scripts: string[], options: PrepushOptions): number {
  const head = resolveCommit("HEAD");
  if (!head) throw new Error("Cannot resolve HEAD for pre-push checks.");
  const target = pullRequestBase();
  let base: string | undefined;
  if (options.hook) {
    const selection = selectPushBase(
      readFileSync(0, "utf8"),
      head,
      options.hook,
      mergeBase,
      resolveCommit,
      target.branch,
    );
    if ("skip" in selection) return 0;
    base = selection.base;
  } else {
    base = mergeBase(options.base ?? target.ref);
    if (options.base && !base) throw new Error(`Cannot compare with "${options.base}".`);
  }
  console.info(`Comparing with ${base ?? "nothing, so every check runs in full"}`);
  return runScripts("pre-push", scripts, { base, dryRun: options.dryRun, head });
}

if (import.meta.main) {
  try {
    new Command("devtools pr prepush")
      .description("Run package.json scripts before a push and stop at the first failure")
      .argument("<scripts...>", "Root scripts. <name>:affected replaces <name> when it exists")
      .option("--base <ref>", "Branch or commit to compare with (defaults to pr.base)")
      .option("--hook <remote>", "Read the pushed refs from Git on stdin")
      .option("--dry-run", "Show the selected scripts without running them")
      .action((scripts: string[], options: PrepushOptions) => {
        process.exitCode = prepush(scripts, options);
      })
      .parse();
  } catch (error) {
    console.error(formatError(error));
    process.exitCode = 1;
  }
}
