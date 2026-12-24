import { Command } from "commander";

import { registerHostCommands } from "./mystudio-commands.ts";
import { commandGroups, registerCommands } from "./register.ts";

/** Render every public command and nested subcommand, without executing any actions. */
export function renderCommandCatalog(): string {
  const program = new Command("devtools").enablePositionalOptions();
  registerCommands(program);
  registerHostCommands(program);
  const rows = new Map<string, string>();
  for (const command of program.commands) {
    rows.set(command.name(), command.description());
  }
  for (const group of commandGroups()) {
    for (const [sub, { description }] of Object.entries(group.subcommands)) {
      rows.set(`${group.name} ${sub}`, description);
    }
  }
  const lines = [...rows]
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(
      ([name, description]) =>
        `| \`devtools ${name}\` | ${description.replaceAll("|", "\\|")} | \`devtools ${name} --help\` |`,
    );
  return ["| Command | Purpose | Options |", "| --- | --- | --- |", ...lines].join("\n");
}
