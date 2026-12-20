import { join } from "node:path";

import { Command } from "commander";

import { runTool } from "../run.ts";

new Command("check-architecture")
  .description("Check dependency boundaries with dependency-cruiser")
  .option(
    "--config <file>",
    "Dependency rules",
    join(import.meta.dirname, ".dependency-cruiser.cjs"),
  )
  .option("--output-type <format>", "Output format", "err")
  .argument("[paths...]", "Directories to check", ["apps", "packages", "tools"])
  .action((paths: string[], options: { config: string; outputType: string }) => {
    process.exitCode = runTool("depcruise", [
      "--config",
      options.config,
      "--output-type",
      options.outputType,
      ...paths,
    ]);
  })
  .parse();
