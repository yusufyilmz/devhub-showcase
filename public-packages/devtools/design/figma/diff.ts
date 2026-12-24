import { readFileSync } from "node:fs";

import { projectPath } from "../../shared/repository/project.ts";
import { repoRoot } from "../../shared/repository/repository.ts";
import { settings } from "../../shared/settings.ts";
import { configuredFileId, figmaClient, record, versionId } from "./api.ts";
import { addRoot, compare, type Library } from "./compare.ts";
import { mappings } from "./register.ts";

export type DiffOptions = { from?: string; to?: string; node?: string };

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

async function sources(fileKey: string, pages: string[], { from, to, node }: DiffOptions) {
  if ((from === undefined) !== (to === undefined)) throw new Error("Supply both --from and --to.");
  const roots = node === undefined ? pages : [node.replace("-", ":")];
  if (from?.endsWith(".json") || to?.endsWith(".json")) {
    if (!from?.endsWith(".json") || !to?.endsWith(".json"))
      throw new Error("Supply two JSON files.");
    const a = offline(from, fileKey);
    const b = offline(to, fileKey);
    const ids = node === undefined ? Object.keys(a.nodes) : roots;
    if (
      node === undefined &&
      (ids.length !== Object.keys(b.nodes).length || ids.some((id) => !Object.hasOwn(b.nodes, id)))
    ) {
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

type DiffReport = ReturnType<typeof compare> & {
  coverage: string;
  roots: string[];
  source: string;
};

export async function diff(options: DiffOptions): Promise<DiffReport> {
  const config = settings.figma;
  if (!config || !Array.isArray(config.pages) || !config.register) {
    throw new Error("Configure figma.fileUrl, pages and register in repo-cli.json.");
  }
  const { fileUrl, pages, register } = config;
  const fileKey = configuredFileId(fileUrl);
  const code = mappings(readFileSync(projectPath(repoRoot, register), "utf8"));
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
