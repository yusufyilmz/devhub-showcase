#!/usr/bin/env node

/** biome-ignore-all lint/complexity/noExcessiveCognitiveComplexity: scripts */

/**
 * Rename every directory under a root to kebab-case and rewrite relative
 * imports that point at those directories.
 *
 * Files inside those directories stay as they are. `Button/Button.tsx` becomes
 * `button/Button.tsx`.
 *
 * Usage:
 *   pnpm exec devtools check kebab-folders <directory> [--dry-run] [--search <dir>]
 *   pnpm exec devtools check kebab-folders --root <directory> [--dry-run] [--search <dir>]
 */

import fs from "node:fs";
import path from "node:path";

import { Command } from "commander";

import { createConsoleUI } from "../../shared/logger/console-ui.ts";
import { repoRoot } from "../../shared/repository/repository.ts";

const log = createConsoleUI("kebab-folders");

const SKIP_DIRS = new Set([
  ".git",
  ".next",
  ".turbo",
  "coverage",
  "dist",
  "node_modules",
  "playwright-report",
]);

const TEXT_EXTENSIONS = new Set([
  ".cjs",
  ".css",
  ".js",
  ".jsx",
  ".md",
  ".mdx",
  ".mjs",
  ".ts",
  ".tsx",
]);

function toKebab(name: string) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase();
}

function parseArgs(argv: string[]) {
  const cli: Command = new Command("devtools check kebab-folders")
    .description("Rename directories to kebab-case and update references")
    .argument("[directory]", "Root whose child directories are renamed")
    .option("--root <directory>", "Select the root instead of a positional directory")
    .option("--search <directory>", "Search for references within this directory", repoRoot)
    .option("--dry-run", "Show the changes without writing files")
    .parse(argv, { from: "user" });
  const { root, search, dryRun } = cli.opts<{ root?: string; search: string; dryRun?: boolean }>();
  if (root !== undefined && cli.args.length)
    cli.error("Pass the directory either as an argument or with --root, not both");
  const directory = root ?? cli.args[0];
  if (!directory || !search) cli.error("Provide a nonempty directory");
  return { dryRun, root: path.resolve(directory), search: path.resolve(search) };
}

function walkDirectories(root: string) {
  const found: string[] = [];
  function visit(directory: string) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (!entry.isDirectory() || SKIP_DIRS.has(entry.name)) continue;
      const full = path.join(directory, entry.name);
      found.push(full);
      visit(full);
    }
  }
  visit(root);
  return found;
}

function walkFiles(root: string) {
  const found: string[] = [];
  function visit(directory: string) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (SKIP_DIRS.has(entry.name)) continue;
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        visit(full);
      } else if (entry.isFile() && TEXT_EXTENSIONS.has(path.extname(entry.name))) {
        found.push(full);
      }
    }
  }
  visit(root);
  return found;
}

function planRenames(directories: string[]) {
  const plans: { destination: string; directory: string; nextName: string }[] = [];
  const taken = new Map(directories.map((directory) => [directory.toLowerCase(), directory]));

  for (const directory of directories) {
    const currentName = path.basename(directory);
    const nextName = toKebab(currentName);
    if (currentName === nextName) continue;

    const parent = path.dirname(directory);
    const destination = path.join(parent, nextName);
    const occupied = fs.lstatSync(destination, { throwIfNoEntry: false });
    if (
      occupied &&
      (!occupied.isDirectory() || fs.realpathSync(destination) !== fs.realpathSync(directory))
    ) {
      throw new Error(`Kebab-case collision: ${destination} already exists`);
    }
    const key = destination.toLowerCase();
    const previous = taken.get(key);
    if (previous && previous !== directory) {
      throw new Error(
        `Kebab-case collision: ${previous} and ${directory} both become ${destination}`,
      );
    }
    taken.set(key, directory);
    plans.push({ destination, directory, nextName });
  }

  plans.sort((left, right) => right.directory.length - left.directory.length);
  return plans;
}

function rewriteSpecifier(
  specifier: string,
  fromFile: string,
  renamedDirectories: ReadonlyMap<string, string>,
) {
  if (!specifier.startsWith(".")) return specifier;

  const parts = specifier.split("/");
  let current = path.dirname(fromFile);
  const next: string[] = [];
  let changed = false;

  for (const part of parts) {
    if (part === "." || part === "..") {
      current = path.resolve(current, part);
      next.push(part);
      continue;
    }

    const joined = path.resolve(current, part);
    const renamed = renamedDirectories.get(joined);
    if (renamed) {
      next.push(renamed);
      changed = true;
    } else {
      next.push(part);
    }
    current = joined;
  }

  return changed ? next.join("/") : specifier;
}

function rewriteComponentsPath(relativePath: string, relativeNames: ReadonlyMap<string, string>) {
  let oldRelative = "";
  const next: string[] = [];

  for (const segment of relativePath.split("/")) {
    oldRelative = oldRelative ? `${oldRelative}/${segment}` : segment;
    next.push(relativeNames.get(oldRelative) ?? segment);
  }

  return next.join("/");
}

function rootPathPrefixes(root: string, search: string) {
  const relative = path.relative(search, root).split(path.sep).join("/");
  const prefixes = [relative];
  const workspaceIndex = relative.search(/\b(?:public-packages|packages|shared)\//);
  if (workspaceIndex > 0) prefixes.push(relative.slice(workspaceIndex));
  return prefixes.filter(Boolean).sort((left, right) => right.length - left.length);
}

function rewriteRootPaths(
  source: string,
  prefixes: string[],
  relativeNames: ReadonlyMap<string, string>,
) {
  let next = source;

  for (const prefix of prefixes) {
    const escaped = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`(${escaped}/)([A-Za-z0-9_-]+(?:/[A-Za-z0-9_-]+)*)`, "g");
    next = next.replace(pattern, (match, lead, relativePath) => {
      const rewritten = rewriteComponentsPath(relativePath, relativeNames);
      return rewritten === relativePath ? match : `${lead}${rewritten}`;
    });
  }

  return next;
}

function rewriteFile(
  file: string,
  renamedDirectories: ReadonlyMap<string, string>,
  relativeNames: ReadonlyMap<string, string>,
  prefixes: string[],
) {
  const source = fs.readFileSync(file, "utf8");
  let next = source;

  next = next.replace(
    /((?:from|import)\s*(?:\(\s*)?['"])(\.[^'"]+)(['"])/g,
    (match, prefix, specifier, suffix) => {
      const rewritten = rewriteSpecifier(specifier, file, renamedDirectories);
      return rewritten === specifier ? match : `${prefix}${rewritten}${suffix}`;
    },
  );

  next = next.replace(/(\]\()(\.[^)\s]+)(\))/g, (match, prefix, specifier, suffix) => {
    const rewritten = rewriteSpecifier(specifier, file, renamedDirectories);
    return rewritten === specifier ? match : `${prefix}${rewritten}${suffix}`;
  });

  next = rewriteRootPaths(next, prefixes, relativeNames);

  return next === source ? null : next;
}

function renameDirectory(directory: string, destination: string) {
  const parent = path.dirname(directory);
  const caseOnly =
    parent === path.dirname(destination) &&
    path.basename(directory).toLowerCase() === path.basename(destination).toLowerCase();

  if (caseOnly) {
    const temporary = path.join(parent, `.${path.basename(directory)}.kebab-tmp`);
    if (fs.lstatSync(temporary, { throwIfNoEntry: false }))
      throw new Error(`Temporary path already exists: ${temporary}`);
    fs.renameSync(directory, temporary);
    fs.renameSync(temporary, destination);
    return;
  }

  fs.renameSync(directory, destination);
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  if (!fs.existsSync(options.root)) {
    throw new Error(`Root does not exist: ${options.root}`);
  }

  const plans = planRenames(walkDirectories(options.root));
  const renamedDirectories = new Map(plans.map((plan) => [plan.directory, plan.nextName]));
  const relativeNames = new Map(
    plans.map((plan) => [path.relative(options.root, plan.directory), plan.nextName]),
  );
  const prefixes = rootPathPrefixes(options.root, options.search);
  const files = walkFiles(options.search).filter((file) => file !== import.meta.filename);
  const edits: { file: string; next: string }[] = [];

  for (const file of files) {
    const next = rewriteFile(file, renamedDirectories, relativeNames, prefixes);
    if (next != null) edits.push({ file, next });
  }

  log.info(`${options.dryRun ? "Would rename" : "Renaming"} ${plans.length} directories`);
  for (const plan of plans) {
    log.info(`  ${path.relative(options.root, plan.directory)} -> ${plan.nextName}`);
  }
  log.info(`${options.dryRun ? "Would update" : "Updating"} ${edits.length} files`);

  if (options.dryRun) return;

  for (const edit of edits) fs.writeFileSync(edit.file, edit.next);
  for (const plan of plans) renameDirectory(plan.directory, plan.destination);
}

if (import.meta.main) {
  try {
    main();
  } catch (error) {
    log.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
