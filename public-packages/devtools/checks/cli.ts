import { Command } from "commander";

import { projectManifest, runScript } from "../shared/cli/run.ts";
import { settings } from "../shared/settings.ts";

// Expose the checks the host actually defines. Nested scripts need an explicit alias.
const { scripts = {} } = projectManifest();
const checks: Record<string, string> = Object.fromEntries(
  Object.keys(scripts)
    .filter((key) => /^check:[a-z0-9-]+$/.test(key))
    .map((key) => [key.slice("check:".length), key]),
);
Object.assign(checks, settings.checks);

const program = new Command("devtools check scripts").description("Repository checks");

for (const [name, script] of Object.entries(checks)) {
  program
    .command(name)
    .description(`Run ${script}`)
    .allowUnknownOption(true)
    .allowExcessArguments(true)
    .action((_options, cmd: Command) => {
      process.exitCode = runScript(script, cmd.args);
    });
}

program.parse();
