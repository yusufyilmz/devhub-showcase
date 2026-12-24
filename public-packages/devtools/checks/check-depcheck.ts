import { resolve } from "node:path";

import { Command } from "commander";

import { runTool } from "../shared/cli/run.ts";
import { checkDependencies, defaultConfig } from "../shared/depcheck-workspaces.ts";
import { repoRoot } from "../shared/repository/repository.ts";
import { resultsDirOption } from "./health/options.ts";

type Options = {
  config: string;
  resultsDir?: string;
  workspace?: string;
  workspaces?: boolean;
};

new Command("devtools check depcheck")
  .description("Detect missing and unused dependencies with depcheck")
  .option("--workspace <directory>", "Check one workspace instead of the repository root")
  .option("--workspaces", "Check every workspace in parallel with Turbo")
  .option("--config <file>", "Dependency scan options", defaultConfig)
  .addOption(resultsDirOption())
  .allowUnknownOption()
  .argument("[args...]", "Additional depcheck options")
  .action((args: string[], options: Options) => {
    if (options.workspaces) {
      const config = options.config === defaultConfig ? [] : ["--config", resolve(options.config)];
      const results = options.resultsDir ? ["--results-dir", options.resultsDir] : [];
      const extra = [...config, ...results, ...args];
      process.exitCode = runTool("turbo", [
        "run",
        "depcheck",
        "--env-mode=loose",
        "--continue",
        ...(extra.length ? ["--", ...extra] : []),
      ]);
      return;
    }
    process.exitCode =
      options.workspace || options.resultsDir
        ? checkDependencies(
            options.config,
            args,
            resolve(repoRoot, options.workspace ?? "."),
            Boolean(options.resultsDir),
          )
        : runTool("depcheck", [".", "--config", options.config, ...args]);
  })
  .parse();
