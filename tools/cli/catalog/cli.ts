import { parseArgs } from "node:util";

import { type CatalogOptions, generateCatalogs } from "./catalogs.ts";

function parseArguments(args: string[], preset?: string): CatalogOptions {
  const { values } = parseArgs({
    args: args.filter((arg) => arg !== "--"),
    options: { check: { type: "boolean" }, package: { type: "string" }, root: { type: "string" } },
  });
  for (const option of ["package", "root"] as const) {
    if (values[option] === "") throw new Error(`--${option} requires a value`);
  }
  if (preset && values.package !== undefined && values.package !== preset)
    throw new Error(`This alias only supports ${preset}`);
  return { check: values.check, package: values.package ?? preset, root: values.root };
}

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

export function runCatalogCli(args: string[], preset?: string) {
  if (args.includes("--help") || args.includes("-h")) {
    process.stdout.write(
      [
        "Generate workspace CATALOG.md files",
        "",
        "  --check           Check for stale catalogs without writing files",
        "  --package <name>  Select one workspace package by exact name",
        "  --root <path>     Select a different workspace",
        "  -h, --help        Show help",
        "",
        preset ? `This alias selects ${preset}.` : "The default scope is the whole workspace.",
        "Keep package guidance in catalog.template.md.",
        "",
      ].join("\n"),
    );
    return;
  }
  try {
    const options = parseArguments(args, preset);
    const result = generateCatalogs(options);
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
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 2;
  }
}
