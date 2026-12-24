import { Command } from "commander";

import { registerCommands } from "./register.ts";

/** Render the same public commands as the CLI, without executing any actions. */
export function renderCommandCatalog(): string {
  const program = new Command("devtools").enablePositionalOptions();
  registerCommands(program);
  const rows = program.commands
    .map((command) => ({ description: command.description(), name: command.name() }))
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  return [
    "| Command | Purpose | Options |",
    "| --- | --- | --- |",
    ...rows.map(
      ({ name, description }) =>
        `| \`devtools ${name}\` | ${description.replaceAll("|", "\\|")} | \`devtools ${name} --help\` |`,
    ),
  ].join("\n");
}
