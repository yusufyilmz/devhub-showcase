#!/usr/bin/env node
import { resolve } from "node:path";

import { program } from "../cli.ts";
import { entry, forward } from "../shared/commands.ts";
import { repoRoot } from "../shared/repository.ts";

// Linked clients should see the same commands as an installed archive.
if (repoRoot === resolve(import.meta.dirname, "../../..")) {
  program.commandsGroup("MyDevStudio");
  forward(
    program,
    "publish",
    "Publish local Changesets releases or check npm archives",
    entry("mydevstudio/publish/cli", process.cwd()),
  );
  forward(program, "setup", "Prepare the Studio workspace", entry("mydevstudio/setup/cli"));
  forward(
    program,
    "verify:changeset",
    "Check that changesets cover each changed public package",
    entry("mydevstudio/ci/verify-changeset"),
  );
}

program.parse();
