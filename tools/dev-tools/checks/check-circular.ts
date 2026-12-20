import { Command } from "commander";

import { knipArgs } from "../shared/knip.ts";
import { run } from "./run.ts";

new Command("check-circular")
  .description("Detect dependency cycles with Knip")
  .allowUnknownOption()
  .argument("[args...]", "Additional Knip options")
  .action((args: string[]) => {
    process.exitCode = run("pnpm", knipArgs(["--cycles", "--reporter", "cycles", ...args]));
  })
  .parse();
