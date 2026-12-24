#!/usr/bin/env node
import { relative } from "node:path";

import { Command, CommanderError } from "commander";

import { formatError } from "../../shared/helpers.ts";
import { repoRoot } from "../../shared/repository/repository.ts";
import { agentRoots, generateAgents, repositoryFor } from "./generate.ts";

type GenerateOptions = {
  adopt?: boolean;
  check?: boolean;
  dryRun?: boolean;
  root?: string;
};

function generate(options: GenerateOptions) {
  if ([options.check, options.adopt, options.dryRun].filter(Boolean).length > 1)
    throw new Error("Provide at most one of --check, --adopt or --dry-run.");
  const roots = agentRoots(repoRoot, options.root);
  if (options.dryRun && roots.length > 1)
    throw new Error("Use --root with --dry-run to preview one guide.");
  for (const root of roots) {
    const result = generateAgents({ ...options, repo: repositoryFor(repoRoot, root), root });
    const folder = relative(repoRoot, root);
    const name = folder ? `${folder}/AGENTS.md` : "AGENTS.md";
    if (options.dryRun) process.stdout.write(result.output);
    else if (options.check && result.changed) {
      process.stderr.write(
        `${name} is missing or out of date. Rerun the generator without --check.\n`,
      );
      process.exitCode = 1;
    } else process.stdout.write(result.changed ? `Generated ${name}\n` : `${name} is up to date\n`);
  }
}

try {
  new Command("devtools generate agents")
    .description("Generate AGENTS.md from repository metadata and optional .agents/rules.yaml.")
    .option(
      "--root <path>",
      "Generate one project root instead of the repository and its agents.roots",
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
