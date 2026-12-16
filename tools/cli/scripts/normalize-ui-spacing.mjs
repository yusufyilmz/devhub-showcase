import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { parse } from "@babel/parser";

const root = path.resolve(import.meta.dirname, "../../..");
const source = path.join(root, "packages/ui/src");
const stylesheet = path.join(root, "packages/theme/src/tokens/sizing/spacing-utilities.css");
const codeExtension = /\.[cm]?[jt]sx?$/;
const utilityPrefix = {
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

function readUtilities(css) {
  const aliases = new Map();
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const declaration =
    /@utility\s+([\w-]+)\s*\{\s*([\w-]+)\s*:\s*var\(\s*(--spacing-[\w-]+)\s*\)\s*;?\s*\}/g;
  for (const [, name, property, token] of rules.matchAll(declaration)) {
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

async function* sourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) yield* sourceFiles(file);
    if (entry.isFile() && (codeExtension.test(file) || file.endsWith(".css"))) yield file;
  }
}

function rewriteClasses(text, aliases, stats, { start = true, end = true } = {}) {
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

function* childNodes(node) {
  for (const value of Object.values(node)) {
    for (const child of Array.isArray(value) ? value : [value]) {
      if (child && typeof child === "object" && "type" in child) yield child;
    }
  }
}

function rewriteCode(file, code, aliases, stats) {
  const plugins = [];
  if (/\.[cm]?tsx?$/.test(file)) plugins.push("typescript");
  if (/\.[cm]?jsx$|\.tsx$/.test(file)) plugins.push("jsx");

  const { program } = parse(code, { plugins, sourceType: "unambiguous" });
  const edits = [];

  function addEdit(start, end, boundaries) {
    const original = code.slice(start, end);
    const text = rewriteClasses(original, aliases, stats, boundaries);
    if (text !== original) edits.push({ end, start, text });
  }

  function visit(node) {
    if (node.type === "StringLiteral") {
      addEdit(node.start + 1, node.end - 1);
      return;
    }
    if (node.type === "TemplateLiteral") {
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

function rewriteCss(css, aliases, stats) {
  return css.replace(
    /\/\*[\s\S]*?\*\/|(@apply\s+)((?:\/\*[\s\S]*?\*\/|[^;{}])+)(?=;|})/g,
    (match, apply, classes) => {
      if (!apply) return match;

      const rewritten = classes
        .split(/(\/\*[\s\S]*?\*\/)/g)
        .map((part, index) => (index % 2 === 0 ? rewriteClasses(part, aliases, stats) : part))
        .join("");
      return apply + rewritten;
    },
  );
}

const args = process.argv.slice(2);
if (args.length === 1 && ["--help", "-h"].includes(args[0])) {
  console.log("Usage: node tools/cli/scripts/normalize-ui-spacing.mjs [--dry-run | --write]");
  console.log(
    "Preview by default. --write applies verified spacing utility replacements in packages/ui/src.",
  );
} else {
  if (args.length > 1 || (args.length === 1 && !["--dry-run", "--write"].includes(args[0]))) {
    throw new Error("Expected --dry-run or --write. Run with --help for usage.");
  }
  const write = args[0] === "--write";
  const aliases = readUtilities(await readFile(stylesheet, "utf8"));
  const unmapped = new Set();
  const changes = [];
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
}
