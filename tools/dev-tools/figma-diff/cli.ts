import { readFileSync } from "node:fs";
import { join } from "node:path";
import { stripVTControlCharacters } from "node:util";

import { Command } from "commander";

import { repoRoot } from "../shared/repository.ts";
import { settings } from "../shared/settings.ts";
import { configuredFileId, figmaClient, record, versionId } from "./api.ts";
import { addRoot, compare, type Library, mappings } from "./compare.ts";

type Options = { from?: string; to?: string; node?: string; json?: boolean };

function offline(path: string, fileKey: string) {
  let data: unknown;
  try {
    data = JSON.parse(readFileSync(path, "utf8"));
  } catch {
    throw new Error("Cannot read Figma snapshot. Supply valid JSON from GET file nodes.");
  }
  const input = record(data);
  if (
    typeof input.version !== "string" ||
    !/^\d+$/.test(input.version) ||
    (input.fileKey !== undefined && input.fileKey !== fileKey)
  ) {
    throw new Error("Expected a Figma nodes response for this file with a version ID.");
  }
  return { nodes: record(input.nodes), version: input.version };
}

async function sources(fileKey: string, pages: string[], { from, to, node }: Options) {
  if ((from === undefined) !== (to === undefined)) throw new Error("Supply both --from and --to.");
  const roots = node === undefined ? pages : [node.replace("-", ":")];
  if (from?.endsWith(".json") || to?.endsWith(".json")) {
    if (!from?.endsWith(".json") || !to?.endsWith(".json"))
      throw new Error("Supply two JSON files.");
    const a = offline(from, fileKey);
    const b = offline(to, fileKey);
    const ids = node === undefined ? Object.keys(a.nodes) : roots;
    if (node === undefined && ids.length !== Object.keys(b.nodes).length) {
      throw new Error("Snapshots must cover the same roots.");
    }
    return {
      from: a.version,
      ids,
      nodes: async (version: string) => (version === a.version ? a.nodes : b.nodes),
      source: "offline",
      to: b.version,
    };
  }
  const pins =
    from !== undefined && to !== undefined
      ? ([versionId(from, fileKey), versionId(to, fileKey)] as const)
      : undefined;
  const api = figmaClient(fileKey, process.env.FIGMA_ACCESS_TOKEN ?? "");
  const [start, end] = pins ?? (await api.releases());
  return {
    from: start,
    ids: roots,
    nodes: api.nodes,
    source: pins ? "explicit" : "history",
    to: end,
  };
}

async function diff(options: Options) {
  const config = settings.figma;
  if (!config || !Array.isArray(config.pages) || !config.register) {
    throw new Error("Configure figma.fileUrl, pages and register in repo-cli.json.");
  }
  const { fileUrl, pages, register } = config;
  const fileKey = configuredFileId(fileUrl);
  const code = mappings(readFileSync(join(repoRoot, register), "utf8"));
  const { source, from, to, ids, nodes } = await sources(fileKey, pages, options);
  if (from === to) throw new Error("Choose two distinct versions.");
  if (!ids.length || !ids.every((id) => /^\d+:\d+$/.test(id)))
    throw new Error("Use a page or component ID such as 118:1103.");
  const before: Library = new Map();
  const after: Library = new Map();
  for (const id of ids) {
    addRoot(before, await nodes(from, id), id);
    addRoot(after, await nodes(to, id), id);
  }
  return {
    roots: ids,
    source,
    ...compare(before, after, code, fileKey, from, to),
    coverage:
      "Component trees only. Verify publication scope, variable values and runtime behavior separately.",
  };
}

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

new Command("figma-diff")
  .description(
    "Compare two Figma component snapshots. Defaults to the last two 'Components published' history labels.",
  )
  .option("--from <version>", "Older version ID, Figma version link or local nodes .json file")
  .option("--to <version>", "Newer version in the same file, or second local nodes .json file")
  .option("--node <id>", "Limit to a page or master ID (e.g. 118:1103)")
  .option("--json", "Return the report with changed layer IDs and fields as JSON")
  .addHelpText("after", "\nOnline reads use FIGMA_ACCESS_TOKEN. No writes or publication.")
  .action(async (options: Options) => {
    const report = await diff(options);
    console.log(options.json ? JSON.stringify(report) : summary(report));
  })
  .parseAsync()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : "Figma comparison failed.");
    process.exitCode = 1;
  });
