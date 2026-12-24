import fs from "node:fs";
import path from "node:path";

import { globPaths } from "../../checks/links/discover.ts";
import { affectedLinkSources, validateLocalLinks } from "../../checks/links/markdown-links.ts";
import { checkFilters, workspaces } from "./commands.ts";
import { skillRoot } from "./discover.ts";
import { checkInstructions, instructions, resources, resourceTarget } from "./instructions.ts";
import { type Finding, finding } from "./report.ts";

const patterns = [
  "**/AGENTS.md",
  "**/CLAUDE.md",
  "**/README.md",
  ".agents/**/*.md",
  "docs/**/*.md",
  "DESIGN.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
];
// Skills have their own rules, plans record past intent and worktrees are other checkouts.
const skipped = new RegExp(
  `^(?:${skillRoot}|\\.agents/plans|\\.claude)/|(?:^|/)(?:wip|generated)/`,
);
const instruction = /^\.agents\/|(?:^|\/)(?:AGENTS|CLAUDE)\.md$/;

const relativePath = (root: string, file: string) =>
  path.relative(root, file).split(path.sep).join("/");

function referencesAny(root: string, file: string, targets: Set<string>) {
  const content = fs.readFileSync(path.join(root, file), "utf8");
  return [...instructions(content)].some(({ line }) =>
    resources(line).some((resource) => targets.has(resourceTarget(root, file, resource))),
  );
}

/** Documents agents read outside the skill folders, narrowed to what `changed` can affect. */
export function selectDocs(directory: string, changed?: string[]) {
  const root = fs.realpathSync(directory);
  const files = globPaths(root, patterns)
    // A symlink would report its target twice.
    .filter((file) => fs.realpathSync(file) === file && fs.statSync(file).isFile())
    .map((file) => relativePath(root, file))
    .filter((file) => !skipped.test(file));
  if (!changed) return files;
  const inbound = new Set(
    affectedLinkSources(
      files.map((file) => path.join(root, file)),
      root,
      changed,
    ).map((file) => relativePath(root, file)),
  );
  const targets = new Set(changed.map((file) => path.resolve(root, file)));
  return files.filter(
    (file) =>
      changed.includes(file) ||
      inbound.has(file) ||
      (instruction.test(file) && referencesAny(root, file, targets)),
  );
}

export function validateDocs(
  directory: string,
  files: string[],
  retired: Record<string, string>,
): Finding[] {
  const root = fs.realpathSync(directory);
  const links = validateLocalLinks(
    files.map((file) => path.join(root, file)),
    root,
  ).map((issue) =>
    finding(
      issue.file,
      issue.rule,
      issue.message,
      "Correct the local path or heading.",
      issue.line,
    ),
  );
  const rules = files
    .filter((file) => instruction.test(file))
    .flatMap((file) =>
      checkInstructions(root, file, fs.readFileSync(path.join(root, file), "utf8"), 0, retired),
    );
  const known = workspaces(root);
  // Evidence records state what was run on a past date.
  const commands = files
    .filter((file) => !file.startsWith("docs/evidence/"))
    .flatMap((file) =>
      checkFilters(root, file, fs.readFileSync(path.join(root, file), "utf8"), known),
    );
  return [...links, ...rules, ...commands];
}
