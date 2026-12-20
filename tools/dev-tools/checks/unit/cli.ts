import { Command } from "commander";

import { run } from "../run.ts";

new Command("check-unit")
  .description("Run the workspace test suites")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[]) => {
    process.exitCode = run("pnpm", ["run", "test", ...args]);
  })
  .parse();
