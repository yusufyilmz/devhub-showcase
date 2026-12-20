import { Command, CommanderError, Option } from "commander";

import { readSettings, settings } from "../shared/settings.ts";
import { type CatalogOptions, generateCatalogs, type RegistryRenderer } from "./catalogs.ts";
import { renderUiCatalogMarkers } from "./ui-registry.ts";

function regenerationCommand(options: CatalogOptions) {
  const command = ["pnpm generate:catalogs"];
  for (const option of ["package", "root"] as const) {
    const value = options[option];
    if (!value) continue;
    const argument = /^[\w@./-]+$/.test(value) ? value : `'${value.replaceAll("'", "'\\''")}'`;
    command.push(`--${option}=${argument}`);
  }
  return command.join(" ");
}

function parseArguments(args: string[], checkOnly: boolean, preset?: string): CatalogOptions {
  const program = new Command(checkOnly ? "check-catalogs" : "catalogs")
    .description(
      checkOnly
        ? "Check workspace catalogs without writing files"
        : "Generate workspace CATALOG.md files",
    )
    .option("--package <name>", "Select a package by exact name")
    .option("--root <directory>", "Select another workspace")
    .addOption(new Option("--ui", "Select the configured UI package").conflicts("package"))
    .addHelpText("after", "Keep package guidance in catalog.guide.md.")
    .exitOverride();
  if (!checkOnly) program.option("--check", "Check for stale catalogs without writing files");
  const values = program
    .parse(
      args.filter((arg) => arg !== "--"),
      { from: "user" },
    )
    .opts<{ check?: boolean; package?: string; root?: string; ui?: boolean }>();
  for (const option of ["package", "root"] as const) {
    if (values[option] === "") throw new Error(`--${option} requires a value`);
  }
  const selected = values.ui
    ? ((values.root ? readSettings(values.root) : settings).uiPackage ?? "@shared/ui")
    : values.package;
  if (preset && selected !== undefined && selected !== preset)
    throw new Error(`This alias only supports ${preset}`);
  return {
    check: checkOnly || values.check,
    package: selected ?? preset,
    root: values.root,
  };
}

export function runCatalogCli(
  args: string[],
  preset?: string,
  renderRegistry?: RegistryRenderer,
  checkOnly = false,
) {
  try {
    const options = parseArguments(args, checkOnly, preset);
    const result = generateCatalogs({ ...options, renderRegistry });
    if (options.check && result.stale.length) {
      process.stderr.write(
        `Catalogs out of date: ${result.stale.join(", ")}\nRegenerate with ${regenerationCommand(options)}\n`,
      );
      process.exitCode = 1;
    } else
      process.stdout.write(
        `${options.check ? "Checked" : "Generated"} ${result.packages.length} package catalogs (${result.changed.length} updated).\n`,
      );
  } catch (error) {
    if (error instanceof CommanderError) {
      process.exitCode = error.exitCode === 0 ? 0 : 2;
      return;
    }
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 2;
  }
}

if (import.meta.main) runCatalogCli(process.argv.slice(2), undefined, renderUiCatalogMarkers);
