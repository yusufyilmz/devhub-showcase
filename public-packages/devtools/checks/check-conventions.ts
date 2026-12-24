import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, posix, resolve } from "node:path";

import { parse } from "@babel/parser";
import { Command } from "commander";

import { inspectBarrel } from "../conventions/barrels.ts";
import {
  checkFile,
  checkFolder,
  checkImport,
  selectViolations,
  type Violation,
} from "../conventions/check.ts";
import { fixConventions } from "../conventions/fix.ts";
import { moduleKind } from "../conventions/module-kind.ts";
import { createCliLogger, writeJson } from "../shared/logger/log.ts";
import { repoRoot } from "../shared/repository.ts";
import { readSettings } from "../shared/settings.ts";
import { sourceFiles } from "../shared/source-files.ts";

function inspect(root: string, file: string, files: ReadonlySet<string>): Violation[] {
  const source = readFileSync(resolve(root, file), "utf8");
  const ast = parse(source, {
    plugins: ["typescript", ...(/\.[jt]sx$/.test(file) ? ["jsx" as const] : [])],
    sourceType: "unambiguous",
  });
  const kind = moduleKind(ast.program, file);
  const imports: string[] = [];
  function visit(value: unknown): void {
    if (!value || typeof value !== "object") return;
    if (Array.isArray(value)) {
      for (const item of value) visit(item);
      return;
    }
    const node = value as Record<string, unknown>;
    if (
      ["ImportDeclaration", "ExportNamedDeclaration", "ExportAllDeclaration"].includes(
        String(node.type),
      )
    ) {
      const specifier = node.source as { value?: string } | undefined;
      if (specifier?.value) imports.push(specifier.value);
    }
    for (const [key, child] of Object.entries(node)) if (key !== "loc") visit(child);
  }
  visit(ast.program);
  const barrelIssues: Violation[] = [];
  for (const statement of ast.program.body) {
    if (statement.type !== "ImportDeclaration") continue;
    const names = statement.specifiers.flatMap((item) =>
      item.type === "ImportSpecifier"
        ? [item.imported.type === "Identifier" ? item.imported.name : item.imported.value]
        : [],
    );
    if (names.length !== statement.specifiers.length) continue;
    const result = inspectBarrel(
      file,
      { names, specifier: statement.source.value },
      files,
      (path) => readFileSync(resolve(root, path), "utf8"),
      (source, target) => {
        const exported = new Set<string>();
        const barrelAst = parse(source, { plugins: ["typescript"], sourceType: "module" });
        for (const item of barrelAst.program.body) {
          if (item.type !== "ExportNamedDeclaration" || !item.source?.value.startsWith("."))
            continue;
          const path = posix.normalize(posix.join(dirname(target), item.source.value));
          if (
            path !== target &&
            ![".ts", ".tsx", ".js", ".jsx"].some((ext) => path + ext === target)
          )
            continue;
          for (const spec of item.specifiers)
            if (spec.type === "ExportSpecifier") {
              const name =
                spec.exported.type === "Identifier" ? spec.exported.name : spec.exported.value;
              const localName =
                spec.local.type === "Identifier" ? spec.local.name : spec.local.value;
              if (name === localName) exported.add(name);
            }
        }
        return exported;
      },
    );
    if (result) barrelIssues.push(result.issue);
  }
  if (
    /\/index\.ts$/.test(file) &&
    ast.program.body.some((item) => item.type === "ExportAllDeclaration")
  )
    barrelIssues.push({
      file,
      message: "Prefer explicit public exports where practical",
      rule: "wildcard-export",
      severity: "info",
    });
  return [
    ...barrelIssues,
    ...checkFile(file, files, kind === "component", kind === "hook"),
    ...imports.flatMap((specifier) => checkImport(file, specifier)),
  ];
}

new Command("check-conventions")
  .description("Report source naming, companion and test-support violations (read-only by default)")
  .option("--root <directory>", "Project root", repoRoot)
  .option("--path <path>", "Repository-relative scope", ".")
  .option("--rule <rule>", "Filter by rule name (barrel-imports includes missing-barrel)")
  .option("--changed", "Only staged, unstaged and untracked changes")
  .option("--json", "Emit JSON diagnostics")
  .option("--error, --errors", "Show and fix errors only")
  .option("--warning, --warnings", "Show and fix warnings only")
  .option("--info", "Show informational suggestions only")
  .option("--strict", "Fail on warnings as well as errors")
  .option("--fix", "Apply conservative filename fixes")
  .option("--dry-run", "Preview fixes without writing")
  .action(
    (options: {
      root: string;
      path: string;
      rule?: string;
      changed?: boolean;
      json?: boolean;
      strict?: boolean;
      errors?: boolean;
      warnings?: boolean;
      info?: boolean;
      fix?: boolean;
      dryRun?: boolean;
    }) => {
      if ([options.errors, options.warnings, options.info].filter(Boolean).length > 1)
        throw new Error("Choose one severity filter, or omit filters to include all diagnostics.");
      const root = resolve(options.root);
      const sourceFolders = readSettings(root).sourceFolders ?? {};
      const log = createCliLogger({ category: "conventions", stream: process.stderr });
      const all = new Set(
        sourceFiles(root, ["."], true).filter((file) => existsSync(resolve(root, file))),
      );
      let selected = sourceFiles(root, [options.path], true).filter((file) => all.has(file));
      if (options.changed) {
        const git = (args: string[]) =>
          execFileSync("git", [...args, "-z", "--", options.path], {
            cwd: root,
            encoding: "utf8",
          }).split("\0");
        const changed = new Set([
          ...git(["diff", "--name-only", "HEAD"]),
          ...git(["ls-files", "--others", "--exclude-standard"]),
        ]);
        selected = selected.filter((file) => changed.has(file));
      }
      const issues: Violation[] = [];
      for (const file of selected.sort()) {
        issues.push(...checkFolder(file, sourceFolders));
        if (
          !file.includes("/src/") ||
          !/\.(?:tsx?|jsx?|mts|cts)$/.test(file) ||
          /\.d\.ts$/.test(file)
        )
          continue;
        try {
          issues.push(...inspect(root, file, all));
        } catch (error) {
          issues.push({ file, message: String(error), rule: "parse-error", severity: "error" });
        }
      }
      const filtered = selectViolations(
        issues.filter(
          (issue) =>
            !options.rule ||
            issue.rule === options.rule ||
            (options.rule === "barrel-imports" && issue.rule === "missing-barrel"),
        ),
        options.errors ? "error" : options.warnings ? "warning" : options.info ? "info" : undefined,
      );
      if (options.fix || options.dryRun) {
        const count = fixConventions(
          root,
          filtered,
          sourceFiles(root, ["."], true),
          !!options.dryRun,
        );
        log.info(
          `${count} filename fix(es) ${options.dryRun ? "proposed" : "applied"}; rerun the checker to review remaining diagnostics.`,
        );
      }
      const errors = filtered.filter((issue) => issue.severity === "error").length;
      const warnings = filtered.filter((issue) => issue.severity === "warning").length;
      const infos = filtered.filter((issue) => issue.severity === "info").length;
      if (options.json) writeJson(filtered);
      else {
        for (const issue of filtered) {
          const message = `${issue.file}: ${issue.rule}: ${issue.message}`;
          if (issue.severity === "error") log.error(message);
          else if (issue.severity === "warning") log.warn(message);
          else log.info(message);
        }
        log.info(`${errors} error(s), ${warnings} warning(s), ${infos} info(s)`);
      }
      process.exitCode = errors || (options.strict && warnings) ? 1 : 0;
    },
  )
  .parse();
