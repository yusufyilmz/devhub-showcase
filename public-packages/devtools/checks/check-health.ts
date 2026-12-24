import { Command, Option } from "commander";

import { runScript, runTool } from "../shared/cli/run.ts";
import { createConsoleUI } from "../shared/logger/console-ui.ts";
import { repoRoot } from "../shared/repository/repository.ts";
import { collect } from "./health/collect.ts";
import { resultsDirOption } from "./health/options.ts";
import { output, totals, writePrSummary, writeReport } from "./health/report.ts";
import { scanSources } from "./health/source.ts";
import { healthTasks } from "./health/turbo.ts";
import { preview } from "./preview.ts";

type Options = {
  audit?: boolean;
  githubOutput?: string;
  list?: boolean;
  pr?: boolean;
  resultsDir?: string;
  scanSources?: boolean;
};

function taskGroup({ audit, pr }: Options) {
  if (audit) return pr ? "//#quality:pr:tasks" : "//#check:quality:tasks";
  return pr ? "//#health:pr:tasks" : "//#health:tasks";
}

if (import.meta.main) {
  new Command("devtools check health")
    .addOption(resultsDirOption().hideHelp())
    .description("Run the maintenance checks in turbo.json and write the health report")
    .argument("[check]", "Run one configured check without writing the report")
    .option("--list", "Show the configured checks without running them")
    .option("--audit", "Run the quality audit")
    .option("--pr", "Report only the checks assigned to this part of the PR workflow")
    .option("--github-output <file>", "Append the PR summary to a GitHub Actions output file")
    .addOption(new Option("--scan-sources").hideHelp().conflicts(["list", "audit", "pr"]))
    .action((only: string | undefined, options: Options, command: Command) => {
      if (options.githubOutput && !options.pr) command.error("--github-output requires --pr.");
      process.chdir(repoRoot);
      if (options.scanSources) return scanSources(options.resultsDir);
      if (command.getOptionValueSource("resultsDir") === "cli")
        command.error("--results-dir requires --scan-sources or an individual health collector.");
      const group = taskGroup(options);
      if (options.list) return preview(group);
      if (only && (options.pr || options.audit))
        command.error("Select a single check with pnpm check:health <check>.");
      if (options.audit && !options.pr) {
        process.exitCode = runTool("turbo", ["run", group, "--env-mode=loose"]);
        return;
      }
      const names = healthTasks(repoRoot, group);
      if (only) {
        const name = names.includes(only) ? only : `check:${only}`;
        if (!names.includes(name)) command.error(`Unknown health check: ${only}`);
        process.exitCode = runScript(name);
        return;
      }
      const log = createConsoleUI("health");
      log.info(`Running ${names.join(", ")}`);
      const checks = collect(names, group);
      if (checks.some((check) => check.status === "incomplete")) process.exitCode = 1;
      if (options.pr) return writePrSummary(checks, options.githubOutput);
      writeReport(checks);
      log.info(totals(checks));
      log.info(`Report saved in ${output}/latest.md and latest.json`);
    })
    .parse();
}
