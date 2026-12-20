import { Command } from "commander";

import { run, scriptManager } from "../shared/run.ts";

new Command("check-security")
  .description("Audit dependencies for high and critical vulnerabilities")
  .option("--prod", "Audit production dependencies only")
  .action(({ prod }) => {
    const manager = scriptManager();
    const production = manager === "npm" ? "--omit=dev" : "--prod";
    process.exitCode = run(manager, [
      "audit",
      ...(prod ? [production] : []),
      "--audit-level",
      "high",
    ]);
  })
  .parse();
