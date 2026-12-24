import fs from "node:fs";
import path from "node:path";

import { globPaths } from "../../checks/links/discover.ts";
import { workspacePatterns } from "../../shared/repository/repository.ts";
import { instructions } from "./instructions.ts";
import { type Finding, finding } from "./report.ts";

interface Workspace {
  directory: string;
  isRoot: boolean;
  scripts: Record<string, string>;
}

// pnpm's own commands. Anything else after a filter must be a script or an installed binary.
const builtins = new Set(
  "add audit create deploy dlx exec i install link list ls outdated pack publish rebuild remove unlink up update why".split(
    " ",
  ),
);
const filtered =
  /\bpnpm((?:\s+(?:(?:--filter|-F)(?:=|\s+)(?:"[^"]*"|'[^']*'|[^\s`'"|]+)|--[\w-]+|-r))+)\s+(?:run\s+)?([\w:.-]+)/g;
const selector = /(?:--filter|-F)(?:=|\s+)("[^"]*"|'[^']*'|[^\s`'"|]+)/g;
// Patterns, paths, ranges and placeholders select more than one known name.
const plainName = /^(?:@[\w-]+\/)?[\w-]+(?:\.[\w-]+)*$/;

export function workspaces(root: string) {
  const found = new Map<string, Workspace>();
  if (!fs.existsSync(path.join(root, "package.json"))) return found;
  const patterns = workspacePatterns(root)
    .filter((pattern) => !pattern.startsWith("!"))
    .map((pattern) => `${pattern}/package.json`);
  for (const file of [path.join(root, "package.json"), ...globPaths(root, patterns)]) {
    const { name, scripts = {} } = JSON.parse(fs.readFileSync(file, "utf8"));
    const directory = path.dirname(file);
    if (name) found.set(name, { directory, isRoot: directory === root, scripts });
  }
  return found;
}

function problem(root: string, known: Map<string, Workspace>, names: string[], command: string) {
  const unknown = names.find((name) => !known.has(name));
  if (unknown) return `No workspace package is named ${unknown}.`;
  const selected = names.flatMap((name) => known.get(name) ?? []);
  const rootName = names.find((name) => known.get(name)?.isRoot);
  if (rootName && known.size > 1) return `--filter ${rootName} selects the repository root.`;
  const runnable = (directory: string) =>
    fs.existsSync(path.join(directory, "node_modules/.bin", command));
  if (
    builtins.has(command) ||
    selected.some(({ directory, scripts }) => command in scripts || runnable(directory)) ||
    runnable(root)
  )
    return;
  return `${names.join(", ")} has no ${command} script.`;
}

/** Filtered pnpm commands must name a workspace package and something it can run. */
export function checkFilters(
  root: string,
  relative: string,
  body: string,
  known: Map<string, Workspace>,
  offset = 0,
) {
  const findings: Finding[] = [];
  if (!known.size) return findings;
  for (const { line, index } of instructions(body)) {
    for (const [, flags = "", word = ""] of line.matchAll(filtered)) {
      const names = [...flags.matchAll(selector)].map(([, name = ""]) =>
        name.replace(/^["']|["']$/g, ""),
      );
      if (!names.length || !names.every((name) => plainName.test(name))) continue;
      const message = problem(root, known, names, word.replace(/\.+$/, ""));
      if (message)
        findings.push(
          finding(
            relative,
            "filter",
            message,
            "Name a package that has the script.",
            index + 1 + offset,
          ),
        );
    }
  }
  return findings;
}
