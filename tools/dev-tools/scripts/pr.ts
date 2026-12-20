import { Argument, Command, Option } from "commander";

import { prepush } from "../checks/verify/prepush.ts";
import { formatError } from "../shared/helpers.ts";
import { commitAndPush } from "./commit-and-push.ts";
import { runPreparation } from "./prepare-pr.ts";

const program = new Command("dev-tools pr").description("Prepare, verify and push changes");

program
  .command("prepare")
  .description("Format changed files and refresh generated repository guides")
  .option("--staged", "Prepare only staged changes for the commit hook")
  .addOption(
    new Option("--require-clean", "Fail if the prepared tree has changes").conflicts("staged"),
  )
  .action(runPreparation);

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

program
  .command("prepush")
  .description("Check the proposed push before Git updates the remote")
  .option("--base <ref>", "Comparison ref when running outside a Git hook", "origin/main")
  .option("--hook <remote>", "Read the proposed ref updates from Git on stdin")
  .option("--dry-run", "Show the selected checks without running them")
  .action((options) => {
    process.exitCode = prepush(options);
  });

try {
  program.parse();
} catch (error) {
  console.error(formatError(error));
  process.exitCode = 1;
}
