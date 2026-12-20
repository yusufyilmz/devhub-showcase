import { Command } from "commander";

import { run } from "../run.ts";

new Command("check-security")
  .description("Audit dependencies for high and critical vulnerabilities")
  .option("--prod", "Audit production dependencies only")
  .action(({ prod }) => {
    process.exitCode = run("pnpm", ["audit", ...(prod ? ["--prod"] : []), "--audit-level", "high"]);
  })
  .parse();
