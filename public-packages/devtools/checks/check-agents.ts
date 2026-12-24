import { Command } from "commander";

import { agentRoots, generateAgents, repositoryFor } from "../agents/instructions/generate.ts";
import { formatError } from "../shared/helpers.ts";
import { repoRoot } from "../shared/repository/repository.ts";

new Command("devtools check agents")
  .description("Check the generated AGENTS.md files without writing files")
  .option(
    "--root <directory>",
    "Check one project root instead of the repository and its agents.roots",
  )
  .action(({ root }: { root?: string }) => {
    try {
      let stale = false;
      for (const dir of agentRoots(repoRoot, root)) {
        if (
          generateAgents({ check: true, repo: repositoryFor(repoRoot, dir), root: dir }).changed
        ) {
          stale = true;
          console.error(
            `${dir} has a missing or out of date AGENTS.md. Run pnpm generate:agents-md.`,
          );
        }
      }
      if (stale) process.exitCode = 1;
      else console.info("AGENTS.md files are up to date");
    } catch (error) {
      console.error(formatError(error));
      process.exitCode = 2;
    }
  })
  .parse();
