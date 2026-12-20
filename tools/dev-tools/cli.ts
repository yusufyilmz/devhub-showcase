#!/usr/bin/env node
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { Command } from "commander";

import { run } from "./checks/run.ts";

const program = new Command("dev-tools")
  .description("Run repository tools, standalone checks and Turbo groups")
  .enablePositionalOptions();
const extension = import.meta.filename.endsWith(".ts") ? "ts" : "js";

// Let each command own its options, help, output and exit status.
function register(name: string, entry: string, description = "") {
  const file = join(import.meta.dirname, `${entry}.${extension}`);
  program
    .command(name)
    .description(description)
    .argument("[args...]")
    .allowUnknownOption()
    .passThroughOptions()
    .helpOption(false)
    .action((args: string[]) => {
      process.exitCode = run(process.execPath, [file, ...args]);
    });
}

register("check", "checks/staged/cli", "Check staged changes");
register("verify", "checks/verify/cli", "Run checks, tests and builds");
register("health", "checks/health/cli", "Collect maintenance reports");
register("agents", "agents/cli", "Generate the repository agent guide");
register("catalogs", "catalog/cli", "Generate workspace catalogs");
register("checks", "checks/cli", "List and run the host's check scripts");
register("clean", "scripts/clean", "Remove generated artifacts");
register("lookup", "lookup/cli", "Search repository symbols and guides");
register("pr", "scripts/pr", "Prepare, verify and submit changes");
register("setup", "scripts/setup", "Set up the workspace or local development");
register("skills", "skills/cli", "Create, validate and link repository skills");
register("storybook", "storybook/cli", "Manage Storybook titles");

// Resolve only installed check folders, never user-supplied paths.
const checks = join(import.meta.dirname, "checks");
for (const folder of readdirSync(checks, { withFileTypes: true })) {
  if (!folder.isDirectory() || ["staged", "verify", "health"].includes(folder.name)) continue;
  if (existsSync(join(checks, folder.name, `cli.${extension}`))) {
    register(`check-${folder.name}`, `checks/${folder.name}/cli`);
  }
}
program.parse();
