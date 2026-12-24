import { resolve } from "node:path";

import type { Command } from "commander";

import { entry, forward } from "../shared/cli/commands.ts";
import { repoRoot } from "../shared/repository/repository.ts";

/** MyStudio commands exist only in this checkout. Installed archives keep the generic tools. */
export function registerHostCommands(program: Command) {
  if (repoRoot !== resolve(import.meta.dirname, "../../..")) return;
  program.commandsGroup("MyStudio");
  forward(
    program,
    "publish",
    "Publish local Changesets releases or check npm archives",
    entry("mystudio/publish/cli", process.cwd()),
  );
  forward(program, "setup", "Prepare the Studio workspace", entry("mystudio/setup/cli"));
  forward(
    program,
    "verify:changeset",
    "Check that changesets cover each changed public package",
    entry("mystudio/ci/verify-changeset"),
  );
}
