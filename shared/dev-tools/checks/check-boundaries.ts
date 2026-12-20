import { Command } from "commander";

import { runTool } from "../shared/run.ts";

new Command("check-boundaries")
  .description("Check workspace imports and dependency boundaries")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[]) => {
    process.exitCode = runTool("turbo", ["boundaries", ...args]);
  })
  .parse();
