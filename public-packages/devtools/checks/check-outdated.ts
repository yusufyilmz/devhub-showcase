import { Command } from "commander";

import { run, scriptManager } from "../shared/cli/run.ts";

new Command("devtools check outdated")
  .description("List outdated production dependencies")
  .allowUnknownOption()
  .argument("[args...]", "Extra arguments for the underlying command")
  .action((args: string[]) => {
    const manager = scriptManager();
    const flags =
      manager === "npm" ? ["--omit=dev", "--omit=optional"] : ["-r", "--prod", "--no-optional"];
    process.exitCode = run(manager, ["outdated", ...flags, ...args]);
  })
  .parse();
