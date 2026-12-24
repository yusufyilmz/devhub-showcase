#!/usr/bin/env node
import { resolve } from "node:path";

import { Command } from "commander";

import { formatError, setFailure } from "../../shared/helpers.ts";
import { createConsoleUI } from "../../shared/logger/console-ui.ts";
import { repoRoot } from "../../shared/repository/repository.ts";
import { generateExports } from "./generate.ts";

const log = createConsoleUI("exports");

try {
  await new Command("devtools generate exports")
    .description("Fill package exports from source folders and exports.config.json")
    .option("--root <directory>", "Workspace root", repoRoot)
    .option("--check", "Report stale exports without writing (exit 1)")
    .action(({ check, root }: { check?: boolean; root: string }) => {
      for (const { added, changed, name, removed } of generateExports({
        check,
        root: resolve(root),
      })) {
        for (const key of added) log.info(`${name} adds ${key}`);
        for (const key of removed) log.warning(`${name} removes ${key}`);
        if (check && changed) {
          log.error(`${name} exports are out of date. Run devtools generate exports.`);
          setFailure();
        } else log.success(`${name} exports ${changed ? "updated" : "are up to date"}`);
      }
    })
    .parseAsync();
} catch (error) {
  log.error(formatError(error));
  setFailure();
}
