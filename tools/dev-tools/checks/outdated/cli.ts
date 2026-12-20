import { Command } from "commander";

import { run } from "../run.ts";

new Command("check-outdated")
  .description("List outdated production dependencies")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[]) => {
    process.exitCode = run("pnpm", ["outdated", "-r", "--prod", "--no-optional", ...args]);
  })
  .parse();
