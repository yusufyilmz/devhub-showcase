import { join } from "node:path";

import type { Command } from "commander";

import { run } from "./run.ts";

export const extension = import.meta.filename.endsWith(".ts") ? "ts" : "js";

export type Invoke = (args: string[]) => number;

const registered = new Map<string, Invoke>();

// Let each command own its options, help, output and exit status.
export function forward(parent: Command, name: string, description: string, invoke: Invoke) {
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
    .argument("[command...]")
    .action((words: string[] = []) => {
      if (!words.length) return program.outputHelp();
      const [name = "", ...rest] = words;
      const invoke = registered.get(name);
      if (!invoke) program.error(`error: unknown command '${name}'`);
      else process.exitCode = invoke([...rest, "--help"]);
    });
}

/** Only registered modules can become subprocesses, in source and installed builds. */
export function entry(module: string, cwd?: string): Invoke {
  const file = join(import.meta.dirname, "../..", `${module}.${extension}`);
  return (args) => run(process.execPath, [file, ...args], cwd);
}
