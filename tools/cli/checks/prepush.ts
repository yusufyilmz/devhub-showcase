import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

import { defaultDocPaths, discoverDocs } from "../links/discover.ts";
import { affectedLinkSources } from "../links/markdown-links.ts";

const repoRoot = fileURLToPath(new URL("../../../", import.meta.url));
const zeroSha = /^0+$/;

type ResolveRef = (ref: string) => string | undefined;

/** Git supplies the actual remote ref on stdin, even if the tracking ref is stale. */
export function selectPushBase(
  input: string,
  head: string,
  remote: string,
  mergeBase: ResolveRef,
  resolveCommit: ResolveRef,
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
    if (!previous || zeroSha.test(previous)) return mergeBase(`refs/remotes/${remote}/main`);
    // A force-push or missing history requires full checks, not a narrower diff.
    const commit = resolveCommit(previous);
    return commit && mergeBase(commit) === commit ? commit : undefined;
  });
  const first = bases[0];
  return { base: bases.every((base) => base === first) ? first : undefined };
}

type Scripts = Record<string, string>;
type Scope = {
  base?: string;
  docs?: string[];
  links?: string[];
  local?: string[];
};

export function isPlatform(files: Set<string>): boolean {
  return files.has("pnpm-workspace.yaml") && (files.has("turbo.json") || files.has("turbo.jsonc"));
}

export function prePushSteps({
  base,
  docs,
  links,
  local,
  scripts,
  platform,
}: Scope & { scripts: Scripts; platform: boolean }): string[][] {
  const scriptStep = (name: string, fallback: string[]) =>
    scripts[name]?.trim() ? ["run", name] : fallback;
  const biome = ["exec", "biome", "check"];
  const steps = [
    [
      ...biome,
      ...(base
        ? ["--vcs-enabled=true", "--vcs-client-kind=git", "--changed", `--since=${base}`]
        : ["."]),
      "--no-errors-on-unmatched",
    ],
  ];
  // Biome --changed compares committed revisions. Include pending work separately.
  if (base && local?.length) {
    steps.push([...biome, "--no-errors-on-unmatched", ...local.map((path) => `./${path}`)]);
  }
  if (!docs) {
    steps.push(scriptStep("lint:docs", ["exec", "markdownlint-cli2", "**/*.{md,mdx}"]));
  } else if (docs.length) {
    steps.push(["exec", "markdownlint-cli2", "--no-globs", ...docs.map((path) => `:${path}`)]);
  }
  if (!links || links.length) {
    const check = scriptStep("check:links", [
      "exec",
      "node",
      "tools/cli/links/cli.ts",
      "--no-external",
    ]);
    steps.push(links ? [...check, "--paths", ...links.map((path) => `./${path}`)] : check);
  }
  const tsc = ["exec", "tsc", "--noEmit"];
  if (platform) {
    steps.push(tsc, ["exec", "turbo", "run", "typecheck", "test", ...(base ? ["--affected"] : [])]);
    if (scripts["changeset:validate"]?.trim()) steps.push(["run", "changeset:validate"]);
  } else {
    steps.push(scriptStep("typecheck", tsc), [
      "exec",
      "vitest",
      "run",
      ...(base ? [`--changed=${base}`] : []),
    ]);
  }
  return steps;
}

export function runPrePush(steps: string[][], run: (args: string[]) => number): number {
  for (const [index, args] of steps.entries()) {
    console.info(`[pre-push ${index + 1}/${steps.length}] pnpm ${args.join(" ")}`);
    const status = run(args);
    if (status !== 0) {
      console.error(`Pre-push failed (exit ${status}). Fix the error and retry.`);
      return status;
    }
  }
  return 0;
}

function git(args: string[]): string | undefined {
  const result = spawnSync("git", args, {
    cwd: repoRoot,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  return result.status === 0 ? result.stdout : undefined;
}

function affectedScope(base: string | undefined): Scope {
  if (!base) return {};
  const diff = (ref: string) => git(["diff", "--name-only", "--no-renames", "-z", ref, "--"]);
  const changed = diff(base);
  const pending = diff("HEAD");
  const untracked = git(["ls-files", "--others", "--exclude-standard", "-z"]);
  if (changed === undefined || pending === undefined || untracked === undefined) return {};

  const paths = (list: string) => [...new Set((list + untracked).split("\0").filter(Boolean))];
  const exists = (path: string) => existsSync(resolve(repoRoot, path));
  const local = paths(pending).filter(exists);
  const files = paths(changed);
  const docs = files.filter((file) => /\.mdx?$/i.test(file) && exists(file));
  const links = files.filter((file) => /\.(mdx?|skill)$/i.test(file) && exists(file));
  const targets = files.filter((file) => !exists(file) || /\.(mdx?|skill)$/i.test(file));
  if (targets.length) {
    const guides = discoverDocs(repoRoot, defaultDocPaths(repoRoot));
    for (const file of affectedLinkSources(guides, repoRoot, targets))
      links.push(relative(repoRoot, file));
  }
  return {
    base,
    docs: files.includes(".markdownlint-cli2.jsonc") ? undefined : docs,
    links: [...new Set(links)],
    local,
  };
}

function main(): number {
  const { values } = parseArgs({
    args: process.argv.slice(2),
    options: { base: { type: "string" }, "dry-run": { type: "boolean" }, hook: { type: "string" } },
  });
  const head = git(["rev-parse", "HEAD"])?.trim();
  if (!head) throw new Error("Cannot resolve HEAD for pre-push checks.");
  const resolveCommit = (ref: string) =>
    git(["rev-parse", "--verify", "--end-of-options", `${ref}^{commit}`])?.trim();
  const mergeBase = (ref: string) => {
    const commit = resolveCommit(ref);
    return commit ? git(["merge-base", head, commit])?.trim() : undefined;
  };
  let base = mergeBase(values.base ?? "origin/main");
  if (values.hook) {
    const selection = selectPushBase(
      readFileSync(0, "utf8"),
      head,
      values.hook,
      mergeBase,
      resolveCommit,
    );
    if ("skip" in selection) return 0;
    base = selection.base;
  }
  const scope = affectedScope(base);
  const platform = isPlatform(new Set(readdirSync(repoRoot)));
  const { scripts = {} } = JSON.parse(readFileSync(resolve(repoRoot, "package.json"), "utf8")) as {
    scripts?: Scripts;
  };
  console.info(
    `Pre-push (${platform ? "Turbo" : "standalone"}): ${scope.base ?? "full checks (comparison unavailable)"}`,
  );
  const steps = prePushSteps({ ...scope, platform, scripts });
  const status = runPrePush(steps, (args) => {
    if (values["dry-run"]) return 0;
    const result = spawnSync("pnpm", args, {
      cwd: repoRoot,
      env: {
        ...process.env,
        ...(platform && scope.base ? { TURBO_SCM_BASE: scope.base, TURBO_SCM_HEAD: head } : {}),
      },
      stdio: "inherit",
    });
    if (result.error) console.error(result.error.message);
    return result.status ?? 1;
  });
  if (status === 0 && !values["dry-run"]) console.info("Pre-push checks passed.");
  return status;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = main();
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
