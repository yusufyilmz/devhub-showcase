import { Command } from "commander";

import { generateAgents } from "../../agents/generate.ts";
import { formatError } from "../../shared/helpers.ts";
import { repoRoot } from "../../shared/repository.ts";

new Command("check-agents")
  .description("Check the generated AGENTS.md without writing files")
  .option("--root <directory>", "Project root", repoRoot)
  .action(({ root }) => {
    try {
      if (generateAgents({ check: true, root }).changed) {
        console.error("AGENTS.md is missing or out of date. Run pnpm cli:agents.");
        process.exitCode = 1;
      } else console.info("AGENTS.md is up to date");
    } catch (error) {
      console.error(formatError(error));
      process.exitCode = 2;
    }
  })
  .parse();
