import { Command } from "commander";

import { runTool } from "../run.ts";
import { checkDependencies, defaultConfig } from "./depcheck-workspaces.ts";

new Command("check-depcheck")
  .description("Detect missing and unused dependencies with depcheck")
  .option("--workspaces", "Check each workspace package instead of the repository root")
  .option("--config <file>", "Dependency scan options", defaultConfig)
  .allowUnknownOption()
  .argument("[args...]", "Additional depcheck options")
  .action((args: string[], options: { config: string; workspaces?: boolean }) => {
    process.exitCode =
      options.workspaces || process.env.HEALTH_RESULTS_DIR
        ? checkDependencies(options.config, args, Boolean(options.workspaces))
        : runTool("depcheck", [".", "--config", options.config, ...args]);
  })
  .parse();
