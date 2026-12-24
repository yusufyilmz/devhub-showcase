#!/usr/bin/env node
import { Command } from "commander";

import { registerCommands } from "./cli/register.ts";
import { configureProgramHelp } from "./shared/help.ts";

export const program = new Command("devtools")
  .description("Project tools, code checks and Git workflows in one command.")
  .enablePositionalOptions();
configureProgramHelp(program);
registerCommands(program);
if (import.meta.main) program.parse();
