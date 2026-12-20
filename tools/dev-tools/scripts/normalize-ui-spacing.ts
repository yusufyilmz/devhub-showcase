import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { type ParserPlugin, parse } from "@babel/parser";
import { Command, Option } from "commander";

import { repositoryRoot } from "../shared/repository.ts";

const root = repositoryRoot(import.meta.dirname);
const source = path.join(root, "packages/ui/src");
const stylesheet = path.join(root, "packages/ui/src/styles/tokens/sizing/spacing-utilities.css");
const codeExtension = /\.[cm]?[jt]sx?$/;
type Aliases = ReadonlyMap<string, string>;
type Stats = { count: number; unmapped: Set<string> };
type Boundaries = { start?: boolean; end?: boolean };
type SyntaxNode = {
  type: string;
  start?: number | null;
  end?: number | null;
  quasis?: { start: number; end: number; tail: boolean }[];
  expressions?: SyntaxNode[];
};

const utilityPrefix: Record<string, string> = {
  "column-gap": "gap-x",
  gap: "gap",
  margin: "m",
  "margin-block": "my",
  "margin-block-end": "mbe",
  "margin-block-start": "mbs",
  "margin-bottom": "mb",
  "margin-inline": "mx",
  "margin-inline-end": "me",
  "margin-inline-start": "ms",
  "margin-left": "ml",
  "margin-right": "mr",
  "margin-top": "mt",
  padding: "p",
  "padding-block": "py",
  "padding-block-end": "pbe",
  "padding-block-start": "pbs",
  "padding-bottom": "pb",
  "padding-inline": "px",
  "padding-inline-end": "pe",
  "padding-inline-start": "ps",
  "padding-left": "pl",
  "padding-right": "pr",
  "padding-top": "pt",
  "row-gap": "gap-y",
};

function readUtilities(css: string) {
  const aliases = new Map<string, string>();
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const declaration =
    /@utility\s+([\w-]+)\s*\{\s*([\w-]+)\s*:\s*var\(\s*(--spacing-[\w-]+)\s*\)\s*;?\s*\}/g;
  for (const [, name, property, token] of rules.matchAll(declaration)) {
    if (!name || !property || !token) continue;
    const prefix = utilityPrefix[property];
    if (!prefix) continue;

    const key = `${prefix}-(${token})`;
    const existing = aliases.get(key);
    if (!existing || name === `${prefix}-${token.slice("--spacing-".length)}`) {
      aliases.set(key, name);
    }
  }
  if (aliases.size === 0) throw new Error(`No semantic spacing utilities found in ${stylesheet}`);
  return aliases;
}

async function* sourceFiles(directory: string): AsyncGenerator<string> {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) yield* sourceFiles(file);
    if (entry.isFile() && (codeExtension.test(file) || file.endsWith(".css"))) yield file;
  }
}

function rewriteClasses(
  text: string,
  aliases: Aliases,
  stats: Stats,
  { start = true, end = true }: Boundaries = {},
) {
  const candidate =
    /(?<![^\s"'\x60])((?:[^\s"'\x60]+:)?!?)([a-z][\w-]*?)-(?:\((--spacing-[\w-]+)\)|\[var\((--spacing-[\w-]+)\)\])(!?)(?=$|[\s"'\x60])/g;

  return text.replace(
    candidate,
    (match, modifiers, prefix, shorthand, arbitrary, important, offset) => {
      if ((!start && offset === 0) || (!end && offset + match.length === text.length)) return match;

      const key = `${prefix}-(${shorthand ?? arbitrary})`;
      const alias = aliases.get(key);
      if (!alias) {
        stats.unmapped.add(key);
        return match;
      }

      stats.count += 1;
      return `${modifiers}${alias}${important}`;
    },
  );
}

function* childNodes(node: SyntaxNode): Generator<SyntaxNode> {
  for (const value of Object.values(node)) {
    for (const child of Array.isArray(value) ? value : [value]) {
      if (child && typeof child === "object" && "type" in child) yield child;
    }
  }
}

function rewriteCode(file: string, code: string, aliases: Aliases, stats: Stats) {
  const plugins: ParserPlugin[] = [];
  if (/\.[cm]?tsx?$/.test(file)) plugins.push("typescript");
  if (/\.[cm]?jsx$|\.tsx$/.test(file)) plugins.push("jsx");

  const { program } = parse(code, { plugins, sourceType: "unambiguous" });
  const edits: { start: number; end: number; text: string }[] = [];

  function addEdit(start: number, end: number, boundaries?: Boundaries) {
    const original = code.slice(start, end);
    const text = rewriteClasses(original, aliases, stats, boundaries);
    if (text !== original) edits.push({ end, start, text });
  }

  function visit(node: SyntaxNode) {
    if (node.type === "StringLiteral" && node.start != null && node.end != null) {
      addEdit(node.start + 1, node.end - 1);
      return;
    }
    if (node.type === "TemplateLiteral" && node.quasis && node.expressions) {
      for (const [index, quasi] of node.quasis.entries()) {
        addEdit(quasi.start, quasi.end, { end: quasi.tail, start: index === 0 });
      }
      for (const expression of node.expressions) visit(expression);
      return;
    }

    for (const child of childNodes(node)) visit(child);
  }

  visit(program);
  let updated = code;
  for (const { start, end, text } of edits.sort((a, b) => b.start - a.start)) {
    updated = updated.slice(0, start) + text + updated.slice(end);
  }
  return updated;
}

function rewriteCss(css: string, aliases: Aliases, stats: Stats) {
  return css.replace(
    /\/\*[\s\S]*?\*\/|(@apply\s+)((?:\/\*[\s\S]*?\*\/|[^;{}])+)(?=;|})/g,
    (match, apply: string, classes: string) => {
      if (!apply) return match;

      const rewritten = classes
        .split(/(\/\*[\s\S]*?\*\/)/g)
        .map((part, index) => (index % 2 === 0 ? rewriteClasses(part, aliases, stats) : part))
        .join("");
      return apply + rewritten;
    },
  );
}

const { write } = new Command("normalize-ui-spacing")
  .description("Replace spacing tokens with equivalent utilities in packages/ui/src")
  .addOption(new Option("--write", "Save changes").conflicts("dryRun"))
  .option("--dry-run", "Preview changes without writing (default)")
  .parse()
  .opts<{ write?: boolean }>();

const aliases = readUtilities(await readFile(stylesheet, "utf8"));
const unmapped = new Set<string>();
const changes: { count: number; file: string; text: string }[] = [];
for await (const file of sourceFiles(source)) {
  const original = await readFile(file, "utf8");
  if (!/(?:\(|\[var\()--spacing-/.test(original)) continue;

  const stats = { count: 0, unmapped };
  const text = file.endsWith(".css")
    ? rewriteCss(original, aliases, stats)
    : rewriteCode(file, original, aliases, stats);
  if (stats.count > 0) changes.push({ count: stats.count, file, text });
}

for (const { file, text, count } of changes) {
  if (write) await writeFile(file, text);
  console.log(`${path.relative(root, file)} (${count})`);
}

const total = changes.reduce((sum, { count }) => sum + count, 0);
console.log(
  `${write ? "Applied" : "Would apply"} ${total} replacements in ${changes.length} files.`,
);
if (unmapped.size > 0) {
  console.log(`No matching utility for ${[...unmapped].sort().join(", ")}`);
}
