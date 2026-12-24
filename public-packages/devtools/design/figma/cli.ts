import { stripVTControlCharacters } from "node:util";

import { Command } from "commander";

import { forward } from "../../shared/cli/commands.ts";
import { runTool } from "../../shared/cli/run.ts";
import { type DiffOptions, diff } from "./diff.ts";

function summary(report: Awaited<ReturnType<typeof diff>>) {
  const lines = [
    `Figma ${report.from} → ${report.to} (${report.source}) · roots ${report.roots.join(", ")}`,
    `${report.before} → ${report.after} families, ${report.changes.length} changed`,
    report.coverage,
  ];
  for (const change of report.changes) {
    const fields = new Set(
      change.layers.flatMap((layer) =>
        layer.fields.length ? layer.fields : [`layer ${layer.status}`],
      ),
    );
    lines.push(
      "",
      `${change.status} · ${change.name} (${change.id}) · ${change.code?.export || "unmapped"}`,
      change.url,
    );
    if (fields.size) lines.push(`  ${change.layers.length} layers · ${[...fields].join(", ")}`);
    for (const [label, paths] of Object.entries(change.code ?? {})) {
      if (paths && label !== "export") lines.push(`  ${label}  ${paths}`);
    }
  }
  return lines.map((line) => stripVTControlCharacters(line).replaceAll(/[\r\n]/g, " ")).join("\n");
}

const figma = new Command("devtools figma")
  .description("Compare releases and manage Code Connect")
  .enablePositionalOptions();

figma
  .command("diff")
  .description(
    "Compare two Figma component snapshots. Defaults to the last two 'Components published' history labels.",
  )
  .option("--from <version>", "Older version ID, Figma version link or local nodes .json file")
  .option("--to <version>", "Newer version in the same file, or second local nodes .json file")
  .option("--node <id>", "Limit to a page or master ID (e.g. 118:1103)")
  .option("--json", "Return the report with changed layer IDs and fields as JSON")
  .addHelpText("after", "\nOnline reads use FIGMA_ACCESS_TOKEN. No writes or publication.")
  .action(async (options: DiffOptions & { json?: boolean }) => {
    const report = await diff(options);
    console.log(options.json ? JSON.stringify(report) : summary(report));
  });

for (const [command, description] of [
  ["check", "Validate mappings with a publish dry run"],
  ["parse", "Parse local mappings as JSON"],
  ["preview", "Preview snippets against Figma components"],
  ["publish", "Publish mappings to Figma"],
] as const) {
  const action = command === "check" ? ["publish", "--dry-run"] : [command];
  forward(figma, command, description, (args) =>
    runTool("figma", [
      "connect",
      ...action,
      "--config",
      "figma.config.json",
      "--skip-update-check",
      "--exit-on-unreadable-files",
      ...args,
    ]),
  );
}

figma.parseAsync().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Figma command failed.");
  process.exitCode = 1;
});
