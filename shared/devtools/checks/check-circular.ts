import { Command } from "commander";

import { knipArgs } from "../shared/knip.ts";
import { runTool } from "../shared/run.ts";

new Command("check-circular")
  .description("Detect dependency cycles with Knip")
  .allowUnknownOption()
  .argument("[args...]", "Additional Knip options")
  .action((args: string[]) => {
    process.exitCode = runTool("knip", knipArgs(["--cycles", "--reporter", "cycles", ...args]));
  })
  .parse();
