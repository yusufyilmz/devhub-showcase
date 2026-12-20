#!/usr/bin/env node
import { Command, CommanderError, Option } from "commander";

import { formatError } from "../shared/helpers.ts";
import { repoRoot } from "../shared/repository.ts";
import { generateAgents } from "./generate.ts";

function generate(options: Parameters<typeof generateAgents>[0]) {
  if (
    !options.root.trim() ||
    [options.check, options.adopt, options.dryRun].filter(Boolean).length > 1
  )
    throw new Error("Provide a root directory and at most one of --check, --adopt or --dry-run.");
  const result = generateAgents(options);
  if (options.dryRun) process.stdout.write(result.output);
  else if (options.check && result.changed) {
    process.stderr.write(
      "AGENTS.md is missing or out of date. Rerun the generator without --check.\n",
    );
    process.exitCode = 1;
  } else
    process.stdout.write(result.changed ? "Generated AGENTS.md\n" : "AGENTS.md is up to date\n");
}

try {
  new Command("agents")
    .description("Generate AGENTS.md from repository metadata and optional .agents/rules.yaml.")
    .addOption(
      new Option("--root <path>", "Select the project root").default(
        repoRoot,
        "current repository",
      ),
    )
    .option("--dry-run", "Print the proposed file without writing")
    .option("--check", "Report missing or stale output without writing (exit 1)")
    .option("--adopt", "Replace a hand-written guide using reviewed project rules")
    .exitOverride()
    .action(generate)
    .parse();
} catch (error) {
  // Commander has already printed usage errors. Reserve exit 1 for stale output.
  if (error instanceof CommanderError) process.exitCode = error.exitCode === 0 ? 0 : 2;
  else {
    process.stderr.write(`${formatError(error)}\n`);
    process.exitCode = 2;
  }
}
