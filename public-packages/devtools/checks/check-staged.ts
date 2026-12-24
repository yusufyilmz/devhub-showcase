import { spawnSync } from "node:child_process";
import { lstatSync } from "node:fs";
import { basename, join, matchesGlob } from "node:path";

import { Argument, Command, Option } from "commander";

import { checkStagedSkills } from "../agents/skills/changes.ts";
import { guards, hasScript, manifest, stagedPaths, withIndex } from "../repository/pr/staged.ts";
import { runScript } from "../shared/cli/run.ts";
import { configFile } from "../shared/configs.ts";
import { repoRoot } from "../shared/repository/repository.ts";
import { readSettings } from "../shared/settings.ts";
import { sourceDepth } from "./conventions/check.ts";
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
      const config = configFile(".markdownlint-cli2.jsonc", directory);
      run(
        "markdownlint-cli2",
        ["--config", config, "--no-globs", ...chunk.map((file) => `:${file}`)],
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
  if (task === "conventions") {
    const roots = Object.keys(readSettings(directory).sourceFolders ?? {});
    const needed = paths.some((file) => file === "repo-cli.json" || sourceDepth(file, roots) >= 0);
    const script = "check:conventions:errors";
    if (needed && hasScript(directory, script) && runScript(script, ["--root", directory]))
      throw new Error(`${script} failed.`);
    return;
  }
  if (task === "catalogs" || task === "agents") {
    if (guards(directory, paths)[task] && runScript(`check:${task}`, ["--root", directory])) {
      throw new Error(`check:${task} failed.`);
    }
    return;
  }
  if (task === "biome") return lint(directory, lintFiles(directory, paths, "biome"), false);
  if (task === "markdown")
    return lint(directory, lintFiles(directory, paths, "markdownlint-cli2"), true);
}

type Options = { list?: boolean; precommit?: boolean; stagedRoot?: string };

function main(task: string | undefined, options: Options) {
  const group = options.precommit ? "//#check:precommit:tasks" : "//#check:tasks";
  if (options.list) return preview(group);
  const paths = stagedPaths();
  if (!paths.length) {
    console.info("Nothing staged");
    return;
  }
  if (options.stagedRoot && task) return check(options.stagedRoot, paths, task);
  withIndex((root) => {
    if (task) return check(root, paths, task);
    run("turbo", ["run", group, "--env-mode=loose"], repoRoot, {
      ...process.env,
      STAGED_CHECK_ROOT: root,
    });
  });
}

try {
  new Command("devtools check")
    .description("Check the staged Git snapshot using the check group in turbo.json")
    .addArgument(
      // Commander rejects other names, even when nothing is staged.
      new Argument("[task]", "Only check one staged task").choices([
        "biome",
        "markdown",
        "skills",
        "catalogs",
        "conventions",
        "agents",
      ]),
    )
    .addOption(
      new Option("--staged-root <directory>", "Use an existing Git snapshot for one task").env(
        "STAGED_CHECK_ROOT",
      ),
    )
    .option("--precommit", "Skip Biome and Markdownlint after lint-staged has run")
    .option("--list", "Show the configured tasks without executing them")
    .action(main)
    .parse();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
