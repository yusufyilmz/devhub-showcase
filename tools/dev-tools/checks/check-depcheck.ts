import { resolve } from "node:path";

import { Command } from "commander";

import { checkDependencies, defaultConfig } from "../shared/depcheck-workspaces.ts";
import { repoRoot } from "../shared/repository.ts";
import { runTool } from "./run.ts";

type Options = { config: string; workspace?: string; workspaces?: boolean };

new Command("check-depcheck")
  .description("Detect missing and unused dependencies with depcheck")
  .option("--workspace <directory>", "Check one workspace instead of the repository root")
  .option("--workspaces", "Check every workspace in parallel with Turbo")
  .option("--config <file>", "Dependency scan options", defaultConfig)
  .allowUnknownOption()
  .argument("[args...]", "Additional depcheck options")
  .action((args: string[], options: Options) => {
    if (options.workspaces) {
      const config = options.config === defaultConfig ? [] : ["--config", resolve(options.config)];
      const extra = [...config, ...args];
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
      options.workspace || process.env.HEALTH_RESULTS_DIR
        ? checkDependencies(options.config, args, resolve(repoRoot, options.workspace ?? "."))
        : runTool("depcheck", [".", "--config", options.config, ...args]);
  })
  .parse();
