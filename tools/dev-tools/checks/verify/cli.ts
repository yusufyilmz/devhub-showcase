import { Command } from "commander";

import { preview } from "../preview.ts";
import { runTool } from "../run.ts";

new Command("verify")
  .description("Run the verification stages configured in turbo.json")
  .option("--fresh", "Accepted for compatibility. Turbo manages task caching.")
  .option("--list", "Show the verification graph without running it")
  .action(({ list }) => {
    if (list) return preview("//#verify:tasks");
    process.exitCode = runTool("turbo", ["run", "//#verify:tasks", "--env-mode=loose"]);
  })
  .parse(
    process.argv.slice(2).filter((arg) => arg !== "--"),
    { from: "user" },
  );
