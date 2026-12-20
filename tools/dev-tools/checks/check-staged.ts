import { spawnSync } from "node:child_process";
import { lstatSync } from "node:fs";
import { basename, join, matchesGlob } from "node:path";

import { Command } from "commander";

import { guards, manifest, stagedPaths, withIndex } from "../pr/staged.ts";
import { repoRoot } from "../shared/repository.ts";
import { checkStagedSkills } from "../skills/changes.ts";
import { preview } from "./preview.ts";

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
      const config = join(directory, "tools/configs/.markdownlint-cli2.jsonc");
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

function check(directory: string, paths: string[], task: string) {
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

function main(task: string | undefined, options: { list?: boolean; precommit?: boolean }) {
  const group = options.precommit ? "//#check:precommit:tasks" : "//#check:tasks";
  if (options.list) return preview(group);
  const paths = stagedPaths();
  if (!paths.length) {
    console.info("Nothing staged");
    return;
  }
  const directory = process.env.STAGED_CHECK_ROOT;
  if (directory && task) return check(directory, paths, task);
  withIndex((root) => {
    if (task) return check(root, paths, task);
    run("turbo", ["run", group, "--env-mode=loose"], repoRoot, {
      ...process.env,
      STAGED_CHECK_ROOT: root,
    });
  });
}

try {
  new Command("check")
    .description("Check the staged Git snapshot using the check group in turbo.json")
    .argument("[task]", "Only check biome, markdown, skills, catalogs or agents")
    .option("--precommit", "Skip Biome and Markdownlint after lint-staged has run")
    .option("--list", "Show the configured tasks without executing them")
    .action(main)
    .parse();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
