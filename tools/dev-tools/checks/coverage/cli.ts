import { Command } from "commander";

import { run } from "../run.ts";

new Command("check-coverage")
  .description("Run unit tests with coverage")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[]) => {
    process.exitCode = run("pnpm", ["run", "test:coverage", ...args]);
  })
  .parse();
