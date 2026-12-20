import { Command } from "commander";

import { scanWorktree } from "../shared/secret-scan.ts";
import { run } from "./run.ts";

new Command("check-secrets")
  .description("Scan the staged diff with Gitleaks and redact matches")
  .option(
    "--worktree [directory]",
    "Check local files for obvious secrets instead of the staged diff",
  )
  .action(({ worktree }: { worktree?: boolean | string }) => {
    process.exitCode = worktree
      ? scanWorktree(typeof worktree === "string" ? worktree : process.cwd())
      : run("gitleaks", ["git", "--staged", "--redact", "--verbose", "."]);
  })
  .parse();
