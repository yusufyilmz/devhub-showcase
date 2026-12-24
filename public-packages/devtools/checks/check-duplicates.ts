import { existsSync, readFileSync } from "node:fs";

import { Command } from "commander";

import { runTool } from "../shared/cli/run.ts";
import { configFile, projectConfigPath } from "../shared/configs.ts";
import { settings } from "../shared/settings.ts";

// Projects that still name their override .jscpd.json keep it.
const legacy = projectConfigPath(".jscpd.json");
const config = existsSync(legacy) ? legacy : configFile("jscpd.json");

new Command("devtools check duplicates")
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
