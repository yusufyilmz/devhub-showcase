import { Command, Option } from "commander";

import { lookupRepository } from "./engine.ts";
import type { LookupOptions } from "./types.ts";

export function makeLookupCommand() {
  return new Command("cli:lookup")
    .description(
      "Search public symbols, catalogs, capabilities, documentation, skills, design and Figma in one JSON response.",
    )
    .argument("<query>", "Quoted search terms or a result id for its complete record")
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
    .option("--cursor <cursor>", "Continue the same search")
    .action((query: string, options: LookupOptions) => {
      const output = lookupRepository(query, options);
      if (output.stdout) process.stdout.write(output.stdout);
      if (output.diagnostic) process.stderr.write(`${output.diagnostic}\n`);
      process.exitCode = output.exitCode;
    });
}
