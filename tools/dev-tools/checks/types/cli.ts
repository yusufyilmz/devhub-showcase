import { Command } from "commander";

import { run } from "../run.ts";

new Command("check-types")
  .description("Check root and workspace TypeScript projects")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[]) => {
    process.exitCode = run("pnpm", ["run", "typecheck", ...args]);
  })
  .parse();
