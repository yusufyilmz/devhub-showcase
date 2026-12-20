import { Command } from "commander";

import { runScript } from "../shared/run.ts";

new Command("check-types")
  .description("Check root and workspace TypeScript projects")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[]) => {
    process.exitCode = runScript("typecheck", args);
  })
  .parse();
