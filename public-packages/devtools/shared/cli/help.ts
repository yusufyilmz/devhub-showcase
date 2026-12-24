import { readFileSync } from "node:fs";
import { join } from "node:path";
import { styleText } from "node:util";

import type { Command } from "commander";

import { extension } from "./commands.ts";

/** Shown in the command list. Each check keeps its full description in its own help. */
export const checkDescriptions: Record<string, string> = {
  "check-accessibility": "Check source files with Biome accessibility rules",
  "check-agents": "Check that AGENTS.md is up to date",
  "check-boundaries": "Check workspace imports and package boundaries",
  "check-build": "Build all workspaces",
  "check-catalogs": "Check that package catalogs are up to date",
  "check-circular": "Find circular imports",
  "check-complexity": "Find functions that are too complex",
  "check-conventions": "Check source naming, imports and test support conventions",
  "check-coverage": "Run unit tests with coverage",
  "check-depcheck": "Find missing and unused dependencies",
  "check-design": "Check that DESIGN.md values match the CSS",
  "check-docs": "Check agent guides and Markdown style",
  "check-duplicates": "Find duplicated code",
  "check-env": "Compare environment settings with their examples",
  "check-exports": "Check package exports and public paths",
  "check-i18n": "Run translation checks",
  "check-imports": "Check import rules and missing CSS files",
  "check-licenses": "Find dependencies with uncommon licenses",
  "check-links": "Find broken Markdown links",
  "check-lint": "Run the linter",
  "check-outdated": "List outdated production dependencies",
  "check-secrets": "Scan staged changes for secrets",
  "check-security": "Find dependencies with known vulnerabilities",
  "check-size": "Check source file and client bundle sizes",
  "check-skills": "Check skill metadata, resources and links",
  "check-todos": "List TODO and FIXME comments",
  "check-types": "Typecheck the root and all workspaces",
  "check-ui-effects": "Compare UI effects with the saved Figma data",
  "check-unit": "Run the workspace test suites",
  "check-unused": "Find unused code, files, dependencies, docs and CSS",
};

const examples = [
  ["devtools --help", "Discover available checks"],
  ["devtools lookup Button", "Find a component, symbol or guide"],
  ["devtools generate catalog --ui", "Create or refresh the UI component catalog"],
  ["devtools check unused --css", "Run one check with an option"],
  ["devtools help check-size", "See the options of a command"],
] as const;

type Style = Parameters<typeof styleText>[0];

// Commander removes the colors when the output does not support them.
const paint = (style: Style, text: string) => styleText(style, text, { validateStream: false });

export function packageVersion() {
  const manifest = join(
    import.meta.dirname,
    extension === "ts" ? "../../package.json" : "../../../package.json",
  );
  return (JSON.parse(readFileSync(manifest, "utf8")) as { version: string }).version;
}

/** Group headings, one line per command and a few examples to start from. */
export function configureProgramHelp(program: Command) {
  const width = Math.max(...examples.map(([command]) => command.length));
  const lines = examples.map(
    ([command, description]) =>
      `  ${paint("green", command.padEnd(width))}  ${paint("dim", description)}`,
  );
  program
    .usage("<command> [options]")
    .version(packageVersion(), "-v, --version", "Show the installed version")
    .helpOption("-h, --help", "Show this help")
    .configureHelp({
      styleOptionText: (text) => paint("yellow", text),
      styleSubcommandText: (text) => paint("green", text),
      styleTitle: (text) => paint(["bold", "cyan"], text),
      subcommandTerm: (command) => command.name(),
    })
    .addHelpText("after", `\n${paint(["bold", "cyan"], "Examples")}\n${lines.join("\n")}`);
}
