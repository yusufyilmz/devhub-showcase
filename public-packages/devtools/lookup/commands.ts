import { spawnSync } from "node:child_process";

import { Command, Option } from "commander";

import {
  findSymbol,
  getArtifactSection,
  lookupRepository,
  searchCapabilities,
  searchCatalog,
  searchDesign,
  searchDocs,
  searchLedgers,
  searchSkills,
} from "./engine.ts";
import type { LookupOptions } from "./types.ts";

const modes = {
  capability: searchCapabilities,
  catalog: searchCatalog,
  design: searchDesign,
  docs: searchDocs,
  figma: searchLedgers,
  ledger: searchLedgers,
  section: getArtifactSection,
  skills: searchSkills,
  symbol: findSymbol,
} as const;

type Mode = keyof typeof modes;
type CommandOptions = LookupOptions & { pretty?: boolean } & Partial<Record<Mode, boolean>>;

/** Indented output for people. jq adds colors when stdout is a terminal. */
function printPretty(json: string) {
  const jq = spawnSync("jq", ["."], { input: json, stdio: ["pipe", "inherit", "inherit"] });
  if (!jq.error) return;
  process.stdout.write(`${JSON.stringify(JSON.parse(json), null, 2)}\n`);
  process.stderr.write("jq not found; printed without colors\n");
}

export function makeLookupCommand() {
  const command = new Command("devtools lookup")
    .description(
      "Search public symbols, catalogs, capabilities, docs, skills, design and Figma. Returns one JSON response.",
    )
    .argument("<query>", "Exact export name, quoted search terms, or a result or locator ID")
    .option("--symbol", "Find an exact exported symbol")
    .option("--capability", "Search capabilities")
    .option("--design", "Search design guidance")
    .option("--section", "Retrieve a full result by its ID")
    .option("--docs", "Search documentation")
    .option("--ledger", "Search Figma ledgers")
    .option("--figma", "Alias for --ledger")
    .option("--skills", "Search agent skills")
    .option("--catalog", "Search catalogs")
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
    .option("--pretty", "Indent the result and color it with jq. --max-tokens counts compact JSON")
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
  devtools lookup Button --package @example/widgets --limit 1 --max-tokens 1000
  devtools lookup Button --pretty
  devtools lookup --symbol Button
  devtools lookup --design 'form spacing'
  devtools lookup --figma Button
  devtools lookup --section '<id>'
  devtools lookup '<id>'`,
    )
    .action((query: string, flags: CommandOptions) => {
      const {
        pretty,
        symbol,
        capability,
        design,
        section,
        docs,
        ledger,
        figma,
        skills,
        catalog,
        ...options
      } = flags;
      const selected = {
        capability,
        catalog,
        design,
        docs,
        figma,
        ledger,
        section,
        skills,
        symbol,
      };
      const active = (Object.keys(modes) as Mode[]).filter((mode) => selected[mode]);
      if (active.length > 1) {
        command.error("Choose only one lookup mode", { code: "lookup.conflictingModes" });
        return;
      }
      const mode = active[0];
      const output = (mode ? modes[mode] : lookupRepository)(query, { ...options, format: "json" });
      if (output.stdout && pretty) printPretty(output.stdout);
      else if (output.stdout) process.stdout.write(output.stdout);
      if (output.diagnostic) process.stderr.write(`${output.diagnostic}\n`);
      process.exitCode = output.exitCode;
    });
  return command;
}
