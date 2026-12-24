import fs from "node:fs";
import path from "node:path";

import { affectedLinkSources } from "../../checks/links/markdown-links.ts";
import { discover, policy, skillRoot } from "./discover.ts";
import { instructions, resources, resourceTarget } from "./instructions.ts";
import { printReport, report } from "./report.ts";
import { validateSkills } from "./validate.ts";

const globalChanges =
  /^(?:repo-cli\.json|pnpm-workspace\.yaml|pnpm-lock\.yaml|package\.json|turbo\.json|AGENTS\.md|\.agents\/(?:rules\.yaml|skills\/\.gitignore)|\.husky\/pre-commit|\.github\/workflows\/ci\.yml|public-packages\/devtools\/(?:cli\.ts|pr\/(?:affected|precommit|scripts|staged)\.ts|shared\/settings\.ts))$|^public-packages\/devtools\/(?:checks\/check-(?:skills|staged|links|agents)\.|(?:skills|agents|links)\/)/;

function owner(relative: string) {
  return relative.startsWith(`${skillRoot}/`) ? relative.split("/")[2] : undefined;
}

function referencesChangedResource(file: string, root: string, targets: Set<string>) {
  const relative = path.relative(root, file);
  for (const { line } of instructions(fs.readFileSync(file, "utf8"))) {
    if (resources(line).some((resource) => targets.has(resourceTarget(root, relative, resource))))
      return true;
  }
  return false;
}

/** Undefined indicates an uncertain or global change. An empty set skips the check. */
export function changedOwners(directory: string, paths: string[]): Set<string> | undefined {
  const root = fs.realpathSync(directory);
  if (paths.some((p) => globalChanges.test(p) || p === skillRoot)) return;
  const settings = policy(root);
  const aliases = [
    ...(settings.requiredAliases ?? []),
    ...(settings.optionalAliases ?? [".claude/skills", ".cursor/skills", ".codex/skills"]),
  ];
  if (paths.some((p) => aliases.includes(p))) return;
  const selected = new Set<string>();
  const targets = new Set(paths.map((p) => path.resolve(root, p)));
  const { files } = discover(root, settings);
  const inbound = affectedLinkSources(files, root, paths);
  for (const name of paths) {
    const folder = owner(name);
    if (folder) selected.add(folder);
  }
  for (const file of files) {
    if (!inbound.includes(file) && !referencesChangedResource(file, root, targets)) continue;
    const folder = owner(path.relative(root, file));
    if (folder) selected.add(folder);
  }
  return selected;
}

export function checkStagedSkills(directory: string, paths: string[]) {
  if (!paths.length) return;
  const owners = changedOwners(directory, paths);
  if (owners?.size === 0) return;
  const result = validateSkills(directory, new Map(), owners);
  const output = report(result, undefined, owners ? "changed" : "full");
  printReport(output);
  if (output.totals.errors) throw new Error("Staged skill validation failed.");
}
