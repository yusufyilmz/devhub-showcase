import { Command } from "commander";

import { runScript } from "../shared/run.ts";

new Command("check-unit")
  .description("Run the workspace test suites")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[]) => {
    process.exitCode = runScript("test", args);
  })
  .parse();
