import { Argument, Command } from "commander";

import { formatError } from "../../shared/helpers.ts";
import { baseOption } from "./affected.ts";
import { commitAndPush } from "./commit-push.ts";
import { prepare } from "./prepare.ts";

const program = new Command("devtools pr").description("Prepare, commit and push changes");

program
  .command("prepare")
  .description("Run package.json scripts that format files and refresh generated ones")
  .argument("<scripts...>", "Root scripts. <name>:affected replaces <name> when it exists")
  .addOption(baseOption())
  .option("--require-clean", "Fail if uncommitted changes remain")
  .option("--dry-run", "Show the selected scripts without running them")
  .action((scripts: string[], options) => {
    process.exitCode = prepare(scripts, options);
  });

program
  .command("commit-push")
  .description("Prepare changes, verify them, commit and push the current branch")
  .addArgument(
    new Argument("<mode>", "Commit staged files or stage all changes").choices(["staged", "all"]),
  )
  .argument("[message]", "Commit message (defaults to the staged topic)")
  .action((mode: "staged" | "all", message?: string) => {
    process.exitCode = commitAndPush(mode, message);
  });

try {
  program.parse();
} catch (error) {
  console.error(formatError(error));
  process.exitCode = 1;
}
