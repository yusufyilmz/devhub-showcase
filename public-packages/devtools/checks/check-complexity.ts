import { Command } from "commander";

import { runTool } from "../shared/cli/run.ts";

new Command("devtools check complexity")
  .description("Check cognitive complexity with Biome")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[]) => {
    process.exitCode = runTool("biome", [
      "check",
      "--only=complexity/noExcessiveCognitiveComplexity",
      "--error-on-warnings",
      ".",
      ...args,
    ]);
  })
  .parse();
