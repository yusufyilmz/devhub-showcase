import { createRequire } from "node:module";

import { Command, CommanderError, Option } from "commander";

import { projectPath } from "../../shared/repository/project.ts";
import { repoRoot } from "../../shared/repository/repository.ts";
import { readSettings, settings } from "../../shared/settings.ts";
import {
  type CatalogOptions,
  generateCatalogs,
  isWorkspacePackage,
  type RegistryRenderer,
} from "./catalogs.ts";
import { generateInstalledCatalog, generateSkillCatalogs } from "./installed.ts";

interface CliOptions extends CatalogOptions {
  /** The UI package comes from node_modules instead of this workspace. */
  installed?: string;
}

// Only the invoking project selects executable code. --root may be an untrusted snapshot.
const renderConfiguredRegistry: RegistryRenderer = (template, registry, owner) => {
  const file = settings.catalogRenderer;
  if (!file) throw new Error(`Configure catalogRenderer in repo-cli.json for ${owner}.`);
  const renderer = createRequire(import.meta.url)(projectPath(repoRoot, file)).default;
  if (typeof renderer !== "function") throw new Error(`${file} must default-export a function.`);
  return renderer(template, registry, owner);
};

function regenerationCommand(options: CliOptions) {
  const command = ["pnpm generate:catalogs"];
  if (options.installed) command.push("--ui");
  for (const option of ["package", "root"] as const) {
    const value = options[option];
    if (!value) continue;
    const argument = /^[\w@./-]+$/.test(value) ? value : `'${value.replaceAll("'", "'\\''")}'`;
    command.push(`--${option}=${argument}`);
  }
  return command.join(" ");
}

function parseArguments(args: string[], checkOnly: boolean, preset?: string): CliOptions {
  const program = new Command(checkOnly ? "check-catalogs" : "catalogs")
    .description(
      checkOnly
        ? "Check workspace catalogs without writing files"
        : "Generate workspace CATALOG.md files",
    )
    .option("--package <name>", "Select a package by exact name")
    .option("--root <directory>", "Select another workspace")
    .addOption(
      new Option("--ui", "Select the configured UI package, from the workspace or npm").conflicts(
        "package",
      ),
    )
    .addHelpText("after", "Write package guidance in CATALOG.md, outside the BEGIN/END blocks.")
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
    ? (values.root ? readSettings(values.root) : settings).uiPackage
    : values.package;
  if (values.ui && !selected && !preset)
    throw new Error("Configure uiPackage in repo-cli.json or select --package <name>.");
  if (preset && selected !== undefined && selected !== preset)
    throw new Error(`This alias only supports ${preset}`);
  const installed =
    values.ui && selected && !isWorkspacePackage(values.root ?? repoRoot, selected)
      ? selected
      : undefined;
  return {
    check: checkOnly || values.check,
    installed,
    package: installed ? undefined : (selected ?? preset),
    root: values.root,
  };
}

export function runCatalogCli(
  args: string[],
  preset?: string,
  renderRegistry: RegistryRenderer = renderConfiguredRegistry,
  checkOnly = false,
) {
  try {
    const options = parseArguments(args, checkOnly, preset);
    const root = options.root ?? repoRoot;
    const result = options.installed
      ? generateInstalledCatalog(
          root,
          { marker: "component-catalog", output: "UI-CATALOG.md", package: options.installed },
          options.check,
        )
      : generateCatalogs({ ...options, renderRegistry });
    if (!options.installed && !options.package) {
      const skills = generateSkillCatalogs(root, options.check);
      result.changed.push(...skills.changed);
      result.packages.push(...skills.packages);
      result.stale.push(...skills.stale);
    }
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

if (import.meta.main) runCatalogCli(process.argv.slice(2));
