import { Command } from "commander";

import { run } from "../run.ts";

new Command("check-complexity")
  .description("Check cognitive complexity with Biome")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[]) => {
    process.exitCode = run("pnpm", [
      "exec",
      "biome",
      "check",
      "--only=complexity/noExcessiveCognitiveComplexity",
      "--error-on-warnings",
      ".",
      ...args,
    ]);
  })
  .parse();
