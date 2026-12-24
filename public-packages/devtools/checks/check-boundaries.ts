import { Command } from "commander";

import { runTool } from "../shared/cli/run.ts";

new Command("devtools check boundaries")
  .description("Check workspace imports and dependency boundaries")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[]) => {
    process.exitCode = runTool("turbo", ["boundaries", ...args]);
  })
  .parse();
