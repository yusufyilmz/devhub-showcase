import { randomUUID } from "node:crypto";
import { existsSync, readdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, resolve } from "node:path";

import { parse } from "@babel/parser";

import { createCliLogger } from "../../shared/logger/log.ts";
import { projectPath } from "../../shared/repository/project.ts";
import { hookName, type Violation } from "./check.ts";

export function suggestedName(issue: Violation): string | undefined {
  if (issue.severity === "info") return undefined;
  if (issue.suggestion) return issue.suggestion;
  const name = basename(issue.file);
  const ext = extname(name);
  const stem = name.slice(0, -ext.length);
  const words = (value: string) =>
    value
      .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
      .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
      .split(/[-_]+/)
      .filter(Boolean);
  const camelHook = (value: string) => {
    const parts = words(value);
    if (parts[0]?.toLowerCase() !== "use" || parts.length < 2) return undefined;
    return `use${parts
      .slice(1)
      .map((word) => word[0]?.toUpperCase() + word.slice(1))
      .join("")}`;
  };
  if (issue.rule === "hook-naming") {
    const target = camelHook(stem);
    return target ? target + ext : undefined;
  }
  if (issue.rule === "fixture-naming")
    return name.replace(/\.(?:fixture|examples)\./, ".fixtures.");
  if (issue.rule === "companion-naming" && /\.(?:ts|tsx|js|jsx)\.(?:test|spec)\./.test(name))
    return name.replace(/\.(?:ts|tsx|js|jsx)(?=\.(?:test|spec)\.)/, "");
  if (issue.rule === "companion-naming") {
    const [owner = "", ...suffix] = stem.split(".");
    return (
      [hookName.test(owner) ? owner : words(owner).join("-").toLowerCase(), ...suffix].join(".") +
      ext
    );
  }
  if (issue.rule !== "file-naming" || stem.includes(".")) return undefined;
  return (
    (issue.message.includes("PascalCase")
      ? words(stem)
          .map((word) => word[0]?.toUpperCase() + word.slice(1))
          .join("")
      : words(stem).join("-").toLowerCase()) + ext
  );
}

/** Only rewrite statically resolved relative string literals. Ambiguous references block a rename. */
export function rewriteReferences(
  source: string,
  importer: string,
  from: string,
  to: string,
): string | undefined {
  const oldName = basename(from, extname(from));
  const newName = basename(to, extname(to));
  if (!source.includes(oldName)) return source;
  const edits: { start: number; end: number; value: string }[] = [];
  const ast = parse(source, {
    plugins: ["typescript", ...(/\.[jt]sx$/.test(importer) ? ["jsx" as const] : [])],
    sourceType: "unambiguous",
  });
  let blocked = false;
  function visit(value: unknown): void {
    if (!value || typeof value !== "object") return;
    if (Array.isArray(value)) {
      value.forEach(visit);
      return;
    }
    const node = value as Record<string, unknown>;
    if (node.type === "StringLiteral" && typeof node.value === "string") {
      const spec = node.value;
      const leaf = spec.split("/").at(-1) ?? "";
      if (leaf === oldName || leaf.startsWith(`${oldName}.`)) {
        if (spec.startsWith(".")) {
          const target = resolve(dirname(importer), spec);
          const absolute = resolve(from);
          const stem = absolute.slice(0, -extname(from).length);
          if (
            target === absolute ||
            target === stem ||
            (/\.(?:js|jsx|mjs|cjs)$/.test(target) &&
              target.slice(0, -extname(target).length) === stem)
          ) {
            edits.push({
              end: Number(node.end) - 1,
              start: Number(node.start) + 1,
              value:
                spec.slice(0, spec.length - leaf.length) + newName + leaf.slice(oldName.length),
            });
          }
        } else if (spec.includes("/") || leaf !== oldName) blocked = true;
      }
    }
    if (node.type === "TemplateElement" && JSON.stringify(node.value).includes(oldName))
      blocked = true;
    for (const [key, child] of Object.entries(node)) if (key !== "loc") visit(child);
  }
  visit(ast.program);
  if (blocked) return undefined;
  let result = source;
  for (const edit of edits.sort((a, b) => b.start - a.start))
    result = result.slice(0, edit.start) + edit.value + result.slice(edit.end);
  return result;
}

export function fixConventions(
  root: string,
  issues: Violation[],
  files: string[],
  dryRun: boolean,
): number {
  const log = createCliLogger({ category: "conventions", stream: process.stderr });
  let count = 0;
  // Renames made here change the paths that later renames must scan.
  let tracked = files;
  const candidates = new Map<string, string>();
  for (const issue of issues) {
    const name = suggestedName(issue);
    if (name && name !== basename(issue.file))
      candidates.set(issue.file, `${dirname(issue.file)}/${name}`);
  }
  for (const [from, to] of candidates) {
    const oldPath = projectPath(root, from);
    const newPath = projectPath(root, to);
    const oldName = basename(from, extname(from));
    const edits = new Map<string, string>();
    try {
      const entries = readdirSync(dirname(oldPath));
      if (
        entries.some(
          (entry) =>
            entry !== basename(oldPath) && entry.toLowerCase() === basename(newPath).toLowerCase(),
        )
      )
        throw new Error("destination exists");
      if (!entries.includes(basename(oldPath))) throw new Error("source missing");
      for (const file of tracked) {
        if (!/\.(?:[cm]?[jt]sx?|jsonc?|ya?ml|css|md|mdx)$/.test(file)) continue;
        let path: string;
        try {
          path = projectPath(root, file);
        } catch (error) {
          if (String(error).includes("Unsafe symlink in project path:")) continue;
          throw error;
        }
        if (!existsSync(path)) continue;
        const source = readFileSync(path, "utf8");
        if (!source.includes(oldName)) continue;
        if (!/\.[cm]?[jt]sx?$/.test(file)) {
          if (source.includes(`/${oldName}`)) {
            if (/\.mdx?$/.test(file)) log.warn(`Review documentation reference in ${file}`);
            else throw new Error(`review reference in ${file}`);
          }
          continue;
        }
        const updated = rewriteReferences(source, path, oldPath, newPath);
        if (updated === undefined) throw new Error(`review ambiguous reference in ${file}`);
        if (updated !== source) edits.set(path, updated);
      }
      if (!dryRun) {
        const temporary = projectPath(root, `${dirname(from)}/.conventions-${randomUUID()}`);
        const originals = new Map<string, string>();
        let moved = false;
        try {
          for (const [path, content] of edits) {
            originals.set(path, readFileSync(path, "utf8"));
            writeFileSync(path, content);
          }
          renameSync(oldPath, temporary);
          moved = true;
          renameSync(temporary, newPath);
          moved = false;
        } catch (error) {
          if (moved) renameSync(temporary, oldPath);
          for (const [path, content] of originals) writeFileSync(path, content);
          throw error;
        }
        tracked = tracked.map((file) => (file === from ? to : file));
      }
      log.info(
        `${dryRun ? "WOULD RENAME" : "RENAMED"} ${from} -> ${to} (${edits.size} reference file(s))`,
      );
      if (from.toLowerCase() === to.toLowerCase() && !dryRun)
        log.info(`Record the case-only rename in Git with: git mv ${from} ${to}`);
      count++;
    } catch (error) {
      log.warn(`SKIP ${from}: ${String(error)}`);
    }
  }
  return count;
}
