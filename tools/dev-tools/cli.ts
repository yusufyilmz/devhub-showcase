#!/usr/bin/env node
import { readdirSync } from "node:fs";
import { join } from "node:path";

import { Command } from "commander";

import { run } from "./checks/run.ts";

const program = new Command("dev-tools")
  .description("Run repository tools, standalone checks and Turbo groups")
  .enablePositionalOptions();
const extension = import.meta.filename.endsWith(".ts") ? "ts" : "js";

// Let each command own its options, help, output and exit status.
function register(name: string, entry: string, description = "", cwd?: string) {
  const file = join(import.meta.dirname, `${entry}.${extension}`);
  program
    .command(name)
    .description(description)
    .argument("[args...]")
    .allowUnknownOption()
    .passThroughOptions()
    .helpOption(false)
    .action((args: string[]) => {
      process.exitCode = run(process.execPath, [file, ...args], cwd);
    });
}

const groups = new Map<string, [string, string]>([
  ["check-staged", ["check", "Check staged changes"]],
  [
    "check-verify",
    [
      "verify",
      "Run checks and affected types and tests, or use --full for all workspaces and builds",
    ],
  ],
  ["check-health", ["health", "Collect maintenance reports"]],
]);
for (const [file, [name, description]] of groups) register(name, `checks/${file}`, description);
register("agents", "agents/cli", "Generate the repository agent guide");
register("catalogs", "catalog/cli", "Generate workspace catalogs");
register("checks", "checks/cli", "List and run the host's check scripts");
register("clean", "clean/cli", "Remove build output, test artifacts or caches");
register("figma-diff", "figma-diff/cli", "Compare Figma versions and locate affected components");
register(
  "kebab-folders",
  "kebab-folders/cli",
  "Rename folders and update references",
  process.cwd(),
);
register("lookup", "lookup/cli", "Search repository symbols and guides");
register("pr", "pr/cli", "Prepare, commit and push changes");
register("precommit", "pr/precommit", "Run package.json scripts before a commit");
register("prepush", "pr/prepush", "Run package.json scripts before a push");
register("setup", "setup/cli", "Set up the workspace or local development");
register("skills", "skills/cli", "Create, validate and link repository skills");
register("storybook", "storybook/cli", "Manage Storybook titles");

register("sync-ui-models", "sync-ui-models/cli", "Update or check generated UI models");
register("typegen", "typegen/cli", "Generate database types from the local database");

// The three Turbo groups above have their own public names.
for (const file of readdirSync(join(import.meta.dirname, "checks"), { withFileTypes: true })) {
  if (!file.isFile() || !file.name.endsWith(`.${extension}`)) continue;
  const name = file.name.slice(0, -extension.length - 1);
  if (/^check-[a-z0-9-]+$/.test(name) && !groups.has(name)) register(name, `checks/${name}`);
}
program.parse();
