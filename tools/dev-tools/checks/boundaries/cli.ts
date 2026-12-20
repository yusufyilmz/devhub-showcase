import { Command } from "commander";

import { run } from "../run.ts";

new Command("check-boundaries")
  .description("Check workspace imports and dependency boundaries")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[]) => {
    process.exitCode = run("pnpm", ["exec", "turbo", "boundaries", ...args]);
  })
  .parse();
