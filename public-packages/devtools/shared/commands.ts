import { join } from "node:path";

import type { Command } from "commander";

import { run } from "./run.ts";

export const extension = import.meta.filename.endsWith(".ts") ? "ts" : "js";

const registered = new Map<string, (args: string[]) => number>();

// Let each command own its options, help, output and exit status.
export function forward(
  parent: Command,
  name: string,
  description: string,
  invoke: (args: string[]) => number,
) {
  registered.set(name, invoke);
  parent
    .command(name)
    .description(description)
    .argument("[args...]")
    .allowUnknownOption()
    .passThroughOptions()
    .helpOption(false)
    .action((args: string[]) => {
      process.exitCode = invoke(args);
    });
}

/** Open the help that a command prints itself. Without a name, list all commands. */
export function addHelpCommand(program: Command) {
  program
    .helpCommand(false)
    .command("help")
    .description("Show the options of a command")
    .argument("[command]")
    .action((name?: string) => {
      if (!name) return program.outputHelp();
      const invoke = registered.get(name);
      if (!invoke) program.error(`error: unknown command '${name}'`);
      else process.exitCode = invoke(["--help"]);
    });
}

/** Only registered modules can become subprocesses, in source and installed builds. */
export function entry(module: string, cwd?: string) {
  const file = join(import.meta.dirname, "..", `${module}.${extension}`);
  return (args: string[]) => run(process.execPath, [file, ...args], cwd);
}
