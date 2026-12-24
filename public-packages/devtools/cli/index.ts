#!/usr/bin/env node
import { Command } from "commander";

import { configureProgramHelp } from "../shared/cli/help.ts";
import { registerHostCommands } from "./mystudio-commands.ts";
import { registerCommands } from "./register.ts";

export const program = new Command("devtools")
  .description("Project tools, code checks and Git workflows in one command.")
  .enablePositionalOptions();
configureProgramHelp(program);
registerCommands(program);
registerHostCommands(program);
if (import.meta.main) program.parse();
