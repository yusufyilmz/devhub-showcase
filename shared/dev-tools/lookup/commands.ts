import { Command, Option } from "commander";

import { lookupRepository } from "./engine.ts";
import type { LookupOptions } from "./types.ts";

export function makeLookupCommand() {
  return new Command("lookup")
    .description(
      "Search public symbols, catalogs, capabilities, docs, skills, design and Figma. Returns one JSON response.",
    )
    .argument("<query>", "Exact export name, quoted search terms, or a result or locator ID")
    .option("--root <path>", "Project directory (defaults to the current repository)")
    .option("--package <name>", "Restrict to a package")
    .addOption(
      new Option("--audience <audience>", "Restrict to a catalog audience").choices([
        "UI",
        "SERVER",
        "SHARED",
      ]),
    )
    .option("--limit <number>", "Maximum matches per page", Number, 14)
    .option("--max-tokens <number>", "Total JSON token budget", Number, 4000)
    .option("--cursor <cursor>", "Continue with the same query and filters")
    .addHelpText(
      "after",
      `
Symbol usage
  Search by exact, case-sensitive export name. The usage summary shows
  importer counts, stories, Figma Code Connect files and possible gaps.
  usage.catalogs lists mentions in curated guides. The example command
  is excluded. Use package.json for exports, scripts and dependencies.
  Pass the symbol's ID as the query for importer paths, props, storyNames,
  figmaLinks and references in docs, skills and tests.
  Usage is omitted for names under 3 characters or over 20 symbol matches.

Examples
  dev-tools lookup Button --package @example/widgets --limit 1 --max-tokens 1000
  dev-tools lookup '<id>'`,
    )
    .action((query: string, options: LookupOptions) => {
      const output = lookupRepository(query, options);
      if (output.stdout) process.stdout.write(output.stdout);
      if (output.diagnostic) process.stderr.write(`${output.diagnostic}\n`);
      process.exitCode = output.exitCode;
    });
}
