import { spawnSync } from "node:child_process";
import { lstatSync } from "node:fs";
import { basename, join, matchesGlob } from "node:path";

import { Command } from "commander";

import { guards, manifest, stagedPaths, withIndex } from "../../scripts/staged.ts";
import { repoRoot } from "../../shared/repository.ts";
import { preview } from "../preview.ts";
import { checkStagedSkills } from "../skills/changes.ts";

function run(command: string, args: string[], cwd = repoRoot, env = process.env) {
  const result = spawnSync(command, args, { cwd, env, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} failed with exit ${result.status ?? 1}.`);
}

// Reuse lint-staged's file selection, never its write commands.
function lintFiles(directory: string, paths: string[], tool: string) {
  const rules: Record<string, string[]> = manifest(directory)["lint-staged"];
  const patterns = Object.entries(rules)
    .filter(([, commands]) => commands.some((cmd) => cmd.startsWith(`${tool} `)))
    .map(([pattern]) => pattern);
  return paths.filter(
    (file) =>
      patterns.some((pattern) => matchesGlob(basename(file), pattern)) &&
      lstatSync(join(directory, file), { throwIfNoEntry: false })?.isFile(),
  );
}

function lint(directory: string, files: string[], markdown: boolean) {
  for (let i = 0; i < files.length; i += 100) {
    const chunk = files.slice(i, i + 100);
    if (markdown) {
      const config = join(directory, "tools/dev-tools/checks/docs/.markdownlint-cli2.jsonc");
      const flags = lstatSync(config, { throwIfNoEntry: false })?.isFile()
        ? ["--config", config]
        : [];
      run(
        "markdownlint-cli2",
        [...flags, "--no-globs", ...chunk.map((file) => `:${file}`)],
        directory,
      );
    } else {
      run(
        "biome",
        [
          "check",
          "--files-ignore-unknown=true",
          "--no-errors-on-unmatched",
          ...chunk.map((file) => `./${file}`),
        ],
        directory,
      );
    }
  }
}

function check(directory: string, paths: string[], task?: string) {
  if (!task) {
    run("turbo", ["run", "//#check:tasks", "--env-mode=loose"], repoRoot, {
      ...process.env,
      STAGED_CHECK_ROOT: directory,
    });
    return;
  }
  if (task === "skills") return checkStagedSkills(directory, paths);
  if (task === "catalogs" || task === "agents") {
    if (guards(directory, paths)[task]) run("pnpm", [`check:${task}`, "--root", directory]);
    return;
  }
  if (task === "biome") return lint(directory, lintFiles(directory, paths, "biome"), false);
  if (task === "markdown")
    return lint(directory, lintFiles(directory, paths, "markdownlint-cli2"), true);
  throw new Error("Unknown staged check");
}

function main(task: string | undefined, options: { prepare?: boolean; list?: boolean }) {
  if (options.list) return preview("//#check:tasks");
  if (options.prepare && task) throw new Error("Preparation runs on the whole staged change.");
  const paths = stagedPaths();
  if (!paths.length) {
    console.info("Nothing staged");
    return;
  }
  if (options.prepare) {
    run("pnpm", ["pr:prepare", "--staged"]);
    run("pnpm", ["check:secrets"]);
    return;
  }
  const directory = process.env.STAGED_CHECK_ROOT;
  if (directory && task) return check(directory, paths, task);
  withIndex((root) => check(root, paths, task));
}

try {
  new Command("check")
    .description("Check the staged Git snapshot using the check group in turbo.json")
    .argument("[task]", "Only check biome, markdown, skills, catalogs or agents")
    .option("--prepare", "Run commit preparation before the staged secret scan")
    .option("--list", "Show the configured tasks without executing them")
    .action(main)
    .parse();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
