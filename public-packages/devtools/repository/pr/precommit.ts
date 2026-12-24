import { Command } from "commander";

import { formatError } from "../../shared/helpers.ts";
import { resolveCommit } from "./affected.ts";
import { runScripts } from "./scripts.ts";
import { stagedPaths } from "./staged.ts";

export function precommit(scripts: string[], { dryRun }: { dryRun?: boolean } = {}): number {
  if (!stagedPaths().length) {
    console.info("Nothing staged");
    return 0;
  }
  return runScripts("pre-commit", scripts, { base: resolveCommit("HEAD"), dryRun });
}

if (import.meta.main) {
  try {
    new Command("devtools pr precommit")
      .description("Run package.json scripts before a commit and stop at the first failure")
      .argument("<scripts...>", "Root scripts. <name>:affected replaces <name> when it exists")
      .option("--dry-run", "Show the selected scripts without running them")
      .action((scripts: string[], options) => {
        process.exitCode = precommit(scripts, options);
      })
      .parse();
  } catch (error) {
    console.error(formatError(error));
    process.exitCode = 1;
  }
}
