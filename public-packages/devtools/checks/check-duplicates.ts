import { readFileSync } from "node:fs";

import { Command } from "commander";

import { configFile } from "../shared/configs.ts";
import { runTool } from "../shared/run.ts";
import { settings } from "../shared/settings.ts";

const config = configFile(".jscpd.json");

new Command("check-duplicates")
  .description("Detect duplicated code with jscpd")
  .option("-c, --config <file>", "Use a different jscpd configuration")
  .allowUnknownOption()
  .argument("[args...]", "Paths followed by jscpd options")
  .action((args: string[], options: { config?: string }) => {
    // jscpd interprets paths in a config relative to the config file, but CLI paths relative to cwd.
    if (!options.config && (!args.length || args[0]?.startsWith("-"))) {
      const defaults: { path?: string[] } = JSON.parse(readFileSync(config, "utf8"));
      args.unshift(...(defaults.path ?? settings.health?.sources ?? ["."]));
    }
    process.exitCode = runTool("jscpd", ["--config", options.config ?? config, ...args]);
  })
  .parse();
