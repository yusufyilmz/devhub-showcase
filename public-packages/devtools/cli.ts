#!/usr/bin/env node
import { readdirSync } from "node:fs";
import { join } from "node:path";

import { Command } from "commander";

import { addHelpCommand, entry, extension, forward } from "./shared/commands.ts";
import { checkDescriptions, configureProgramHelp } from "./shared/help.ts";

export const program = new Command("devtools")
  .description("Project tools, code checks and Git workflows in one command.")
  .enablePositionalOptions();
configureProgramHelp(program);

function register(name: string, description: string, module = `${name}/cli`, cwd?: string) {
  forward(program, name, description, entry(module, cwd));
}

program.commandsGroup("Project tools");
addHelpCommand(program);
register("agents", "Generate the repository agent guide");
register("catalogs", "Generate package catalogs", "catalog/cli");
register("design", "Fill DESIGN.md values from the project CSS");
register("ci", "Create Playwright summaries and visual reports", "ci/cli", process.cwd());
register("clean", "Remove build output, test artifacts or caches");
register(
  "kebab-folders",
  "Rename folders and update references",
  "kebab-folders/cli",
  process.cwd(),
);
register("lookup", "Search repository symbols and guides");
register("skills", "Create, validate and link repository skills");
register("storybook", "Manage Storybook titles");

program.commandsGroup("Git workflows");
register("pr", "Prepare, commit and push changes");
register("precommit", "Run package.json scripts before a commit", "pr/precommit");
register("prepush", "Run package.json scripts before a push", "pr/prepush");

program.commandsGroup("Host integrations");
register("checks", "List and run the host's check scripts");
register("sync-ui-models", "Sync files listed in repo-cli.json");
register("typegen", "Generate types from local Supabase with Biome");
const figma = entry("figma/cli");
forward(program, "figma", "Compare releases and manage Code Connect", figma);
forward(program, "figma-diff", "Alias for figma diff", (args) => figma(["diff", ...args]));

program.commandsGroup("Turbo groups");
const groups = new Map<string, [string, string]>([
  ["check-staged", ["check", "Check staged changes"]],
  ["check-verify", ["verify", "Check, typecheck and test affected code (--full for all)"]],
  ["check-health", ["health", "Collect maintenance reports"]],
]);
for (const [file, [name, description]] of groups) register(name, description, `checks/${file}`);

program.commandsGroup("Standalone checks");
for (const file of readdirSync(join(import.meta.dirname, "checks"), { withFileTypes: true })) {
  if (!file.isFile() || !file.name.endsWith(`.${extension}`)) continue;
  const name = file.name.slice(0, -extension.length - 1);
  if (/^check-[a-z0-9-]+$/.test(name) && !groups.has(name))
    register(name, checkDescriptions[name] ?? "", `checks/${name}`);
}
if (import.meta.main) program.parse();
