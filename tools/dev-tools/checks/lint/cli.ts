import { Command, Option } from "commander";

import { run, runTool } from "../run.ts";

type LintOptions = {
  format?: boolean;
  assist?: boolean;
  packages?: boolean;
  strict?: boolean;
  biome?: boolean;
};

const program = new Command("check-lint")
  .description("Run the repository linter or select one alternative lint check")
  .addOption(new Option("--format", "Check formatting").conflicts(["assist", "packages", "strict"]))
  .addOption(new Option("--assist", "Check Biome assists").conflicts(["packages", "strict"]))
  .addOption(new Option("--packages", "Run package linters").conflicts("strict"))
  .option("--strict", "Run the strict Biome and Markdown group")
  .option("--biome", "With --strict, run only Biome and fail on warnings")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[], options: LintOptions) => {
    if (options.biome && !options.strict) program.error("--biome requires --strict");
    process.exitCode = lint(options, args);
  });

function lint(options: LintOptions, args: string[]) {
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
  return run("pnpm", ["run", options.packages ? "lint:packages" : "lint", ...args]);
}

program.parse();
