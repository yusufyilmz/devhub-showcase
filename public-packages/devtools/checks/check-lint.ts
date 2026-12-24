import { Command, Option } from "commander";

import { catalogOutputs } from "../generators/catalog/outputs.ts";
import { baseOption, changedPaths, regularFiles } from "../repository/pr/affected.ts";
import { runScript, runTool } from "../shared/cli/run.ts";
import { repoRoot } from "../shared/repository/repository.ts";

type LintOptions = {
  affected?: boolean;
  base?: string;
  write?: boolean;
  format?: boolean;
  assist?: boolean;
  packages?: boolean;
  strict?: boolean;
  biome?: boolean;
};

const program = new Command("devtools check lint")
  .description("Run the repository linter or select one alternative lint check")
  .addOption(new Option("--format", "Check formatting").conflicts(["assist", "packages", "strict"]))
  .addOption(new Option("--assist", "Check Biome assists").conflicts(["packages", "strict"]))
  .addOption(new Option("--packages", "Run package linters").conflicts("strict"))
  .option("--strict", "Run the strict Biome and Markdown group")
  .option("--biome", "With --strict, run only Biome and fail on warnings")
  .addOption(
    new Option("--affected", "Check only changed files").conflicts([
      "format",
      "assist",
      "packages",
      "strict",
    ]),
  )
  .addOption(baseOption())
  .option("--write", "With --affected, format the files and sort imports instead")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[], options: LintOptions) => {
    if (options.biome && !options.strict) program.error("--biome requires --strict");
    if (options.write && !options.affected) program.error("--write requires --affected");
    process.exitCode = lint(options, args);
  });

function lintAffected({ base, write }: LintOptions, args: string[]) {
  // Without a base, check everything but never rewrite files that have no local changes.
  const paths = changedPaths(base, write ? "HEAD" : undefined);
  if (!paths) {
    if (!write) return runScript("lint", args);
    console.error("Cannot find changed files without a commit to compare with.");
    return 1;
  }
  // Generators own the catalogs.
  const outputs = new Set(catalogOutputs(repoRoot).values());
  const files = regularFiles(paths).filter(
    (path) => !write || !(path.endsWith("/CATALOG.md") || outputs.has(path)),
  );
  const flags = ["--files-ignore-unknown=true", "--no-errors-on-unmatched"];
  if (write) flags.push("--write", "--linter-enabled=false");
  for (let i = 0; i < files.length; i += 100) {
    const chunk = files.slice(i, i + 100).map((path) => `./${path}`);
    const status = runTool("biome", ["check", ...flags, ...args, ...chunk]);
    if (status) return status;
  }
  return 0;
}

function lint(options: LintOptions, args: string[]) {
  if (options.affected) return lintAffected(options, args);
  if (options.strict) {
    return options.biome
      ? runTool("biome", ["ci", "--error-on-warnings", ".", ...args])
      : runTool("turbo", ["run", "//#check:strict:tasks", "--env-mode=loose", ...args]);
  }
  if (options.format) return runTool("biome", ["format", ".", ...args]);
  if (options.assist)
    return runTool("biome", [
      "check",
      "--formatter-enabled=false",
      "--linter-enabled=false",
      ".",
      ...args,
    ]);
  return runScript(options.packages ? "lint:packages" : "lint", args);
}

program.parse();
