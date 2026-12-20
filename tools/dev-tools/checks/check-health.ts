import { spawnSync } from "node:child_process";

import { Command, Option } from "commander";

import { collect } from "../health/collect.ts";
import { output, totals, writeReport } from "../health/report.ts";
import { scanSources } from "../health/source.ts";
import { healthTasks } from "../health/turbo.ts";
import { createConsoleUI } from "../shared/logger/console-ui.ts";
import { repoRoot } from "../shared/repository.ts";
import { preview } from "./preview.ts";

if (import.meta.main) {
  new Command("health")
    .description("Run the maintenance checks in turbo.json and write the health report")
    .argument("[check]", "Run one configured check without writing the report")
    .option("--list", "Show the configured checks without running them")
    .addOption(new Option("--scan-sources").hideHelp().conflicts("list"))
    .action(
      (
        only: string | undefined,
        options: { list?: boolean; scanSources?: boolean },
        command: Command,
      ) => {
        process.chdir(repoRoot);
        if (options.scanSources) return scanSources();
        if (options.list) return preview("//#health:tasks");
        const names = healthTasks();
        if (only) {
          const name = names.includes(only) ? only : `check:${only}`;
          if (!names.includes(name)) command.error(`Unknown health check: ${only}`);
          process.exitCode = spawnSync("pnpm", ["run", name], { stdio: "inherit" }).status ?? 1;
          return;
        }
        const log = createConsoleUI("health");
        log.info(`Running ${names.join(", ")}`);
        const checks = collect(names);
        writeReport(checks);
        log.info(totals(checks));
        log.info(`Report saved in ${output}/latest.md and latest.json`);
        if (checks.some((check) => check.status === "incomplete")) process.exitCode = 1;
      },
    )
    .parse();
}
