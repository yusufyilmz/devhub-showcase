import { Command } from "commander";

import { runTool } from "../shared/cli/run.ts";
import { knipArgs } from "../shared/knip.ts";

new Command("devtools check circular")
  .description("Detect dependency cycles with Knip")
  .allowUnknownOption()
  .argument("[args...]", "Additional Knip options")
  .action((args: string[]) => {
    process.exitCode = runTool("knip", knipArgs(["--cycles", "--reporter", "cycles", ...args]));
  })
  .parse();
