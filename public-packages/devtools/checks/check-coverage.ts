import { Command } from "commander";

import { runScript } from "../shared/run.ts";

new Command("check-coverage")
  .description("Run unit tests with coverage")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[]) => {
    process.exitCode = runScript("test:coverage", args);
  })
  .parse();
