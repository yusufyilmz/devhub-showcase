import { Command, Option } from "commander";

import { collect } from "../health/collect.ts";
import { output, totals, writePrSummary, writeReport } from "../health/report.ts";
import { scanSources } from "../health/source.ts";
import { healthTasks } from "../health/turbo.ts";
import { createConsoleUI } from "../shared/logger/console-ui.ts";
import { repoRoot } from "../shared/repository.ts";
import { preview } from "./preview.ts";
import { run, runTool } from "./run.ts";

type Options = { audit?: boolean; list?: boolean; pr?: boolean; scanSources?: boolean };

function taskGroup({ audit, pr }: Options) {
  if (audit) return pr ? "//#quality:pr:tasks" : "//#audit:quality:tasks";
  return pr ? "//#health:pr:tasks" : "//#health:tasks";
}

if (import.meta.main) {
  new Command("health")
    .description("Run the maintenance checks in turbo.json and write the health report")
    .argument("[check]", "Run one configured check without writing the report")
    .option("--list", "Show the configured checks without running them")
    .option("--audit", "Run the quality audit")
    .option("--pr", "Report only the checks assigned to this part of the PR workflow")
    .addOption(new Option("--scan-sources").hideHelp().conflicts(["list", "audit", "pr"]))
    .action((only: string | undefined, options: Options, command: Command) => {
      process.chdir(repoRoot);
      if (options.scanSources) return scanSources();
      const group = taskGroup(options);
      if (options.list) return preview(group);
      if (only && (options.pr || options.audit))
        command.error("Select a single check with pnpm health <check>.");
      if (options.audit && !options.pr) {
        process.exitCode = runTool("turbo", ["run", group, "--env-mode=loose"]);
        return;
      }
      const names = healthTasks(repoRoot, group);
      if (only) {
        const name = names.includes(only) ? only : `check:${only}`;
        if (!names.includes(name)) command.error(`Unknown health check: ${only}`);
        process.exitCode = run("pnpm", ["run", name]);
        return;
      }
      const log = createConsoleUI("health");
      log.info(`Running ${names.join(", ")}`);
      const checks = collect(names, group);
      if (checks.some((check) => check.status === "incomplete")) process.exitCode = 1;
      if (options.pr) return writePrSummary(checks);
      writeReport(checks);
      log.info(totals(checks));
      log.info(`Report saved in ${output}/latest.md and latest.json`);
    })
    .parse();
}
