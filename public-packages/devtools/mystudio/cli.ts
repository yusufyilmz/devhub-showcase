#!/usr/bin/env node
import { resolve } from "node:path";

import { program } from "../cli.ts";
import { entry, forward } from "../shared/commands.ts";
import { repoRoot } from "../shared/repository.ts";

// Linked clients should see the same commands as an installed archive.
if (repoRoot === resolve(import.meta.dirname, "../../..")) {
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

program.parse();
