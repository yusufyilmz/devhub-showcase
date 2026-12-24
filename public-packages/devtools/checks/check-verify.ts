import { Command } from "commander";

import { runTool } from "../shared/cli/run.ts";
import { preview } from "./preview.ts";

new Command("devtools check verify")
  .description("Run repository checks, then typecheck and test affected workspaces")
  .option("--full", "Check types and tests across all workspaces, build and run maintenance audits")
  .option("--fresh", "Accepted for compatibility. Turbo manages task caching.")
  .option("--list", "Show the verification graph without running it")
  .action(({ full, list }) => {
    const groups = full ? ["//#verify:full:tasks", "//#check:quality:tasks"] : ["//#verify:tasks"];
    for (const group of groups) {
      if (list) {
        preview(group);
        continue;
      }
      const status = runTool("turbo", ["run", group, "--env-mode=loose"]);
      if (status !== 0) {
        process.exitCode = status;
        break;
      }
    }
  })
  .parse(
    process.argv.slice(2).filter((arg) => arg !== "--"),
    { from: "user" },
  );
