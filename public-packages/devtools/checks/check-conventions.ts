import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { parse } from "@babel/parser";
import { Command, Option } from "commander";

import { pullRequestBase } from "../repository/pr/base.ts";
import { sourceFiles } from "../shared/filesystem/source-files.ts";
import { createCliLogger, writeJson } from "../shared/logger/log.ts";
import { repoRoot } from "../shared/repository/repository.ts";
import { readSettings } from "../shared/settings.ts";
import {
  checkFile,
  checkFolder,
  checkImport,
  ruleNames,
  selectViolations,
  sourceDepth,
  type Violation,
} from "./conventions/check.ts";
import { fixConventions } from "./conventions/fix.ts";
import { createImportChecker } from "./conventions/import-paths.ts";
import { moduleKind } from "./conventions/module-kind.ts";
import { exactCasePath } from "./conventions/real-case.ts";

function inspect(
  root: string,
  file: string,
  files: ReadonlySet<string>,
  checkPath: ReturnType<typeof createImportChecker>,
  edits: Map<Violation, { start: number; end: number; replacement: string }>,
  sourceRoots: readonly string[],
): Violation[] {
  const source = readFileSync(resolve(root, file), "utf8");
  const ast = parse(source, {
    plugins: ["typescript", ...(/\.[jt]sx$/.test(file) ? ["jsx" as const] : [])],
    sourceType: "unambiguous",
  });
  const kind = moduleKind(ast.program, file);
  const imports: string[] = [];
  const pathIssues: Violation[] = [];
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
      const specifier = node.source as { value?: string; start?: number; end?: number } | undefined;
      if (specifier?.value) {
        imports.push(specifier.value);
        for (const issue of checkPath(file, specifier.value)) {
          pathIssues.push(issue);
          if (issue.replacement && specifier.start != null && specifier.end != null)
            edits.set(issue, {
              end: specifier.end,
              replacement: JSON.stringify(issue.replacement),
              start: specifier.start,
            });
        }
      }
    }
    for (const [key, child] of Object.entries(node)) if (key !== "loc") visit(child);
  }
  visit(ast.program);
  const barrelIssues: Violation[] = [];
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
    ...pathIssues,
    ...checkFile(file, files, kind === "component", kind === "hook", sourceRoots),
    ...imports.flatMap((specifier) => checkImport(file, specifier)),
  ];
}

/** The commit where the branch left the pull request base. */
function branchPoint(root: string): string {
  const { ref } = pullRequestBase(readSettings(root).pr?.base ?? "origin/main");
  try {
    return execFileSync("git", ["merge-base", "HEAD", ref], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    throw new Error(`No merge base with ${ref}. Fetch it with its history, then run again.`);
  }
}

new Command("devtools check conventions")
  .description("Report source naming, companion and test-support violations (read-only by default)")
  .option("--root <directory>", "Project root", repoRoot)
  .option("--path <path>", "Repository-relative scope", ".")
  .addOption(
    new Option(
      "--rule <rule>",
      "Filter by rule name (import-paths includes both relative import rules)",
    ).choices([...ruleNames, "import-paths"]),
  )
  .option(
    "--package-alias <prefix>",
    "Opt in to package-local aliases, e.g. @ui/ (requires build support)",
  )
  .option("--changed", "Only staged, unstaged and untracked changes")
  .option("--all", "With --changed, also include the commits since the pull request base")
  .option("--json", "Emit JSON diagnostics")
  .option("--error, --errors", "Show and fix errors only")
  .option("--warning, --warnings", "Show and fix warnings only")
  .option("--info", "Show informational suggestions only")
  .option("--strict", "Fail on warnings as well as errors")
  .option("--fix", "Apply conservative filename and import fixes")
  .option("--dry-run", "Preview fixes without writing")
  .action(
    (options: {
      root: string;
      path: string;
      rule?: string;
      changed?: boolean;
      all?: boolean;
      packageAlias?: string;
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
      if (options.packageAlias && !/^[@#][a-zA-Z0-9_-]+\/$/.test(options.packageAlias))
        throw new Error("Package alias must be a prefix such as @ui/ or #ui/.");
      if (options.all && !options.changed) throw new Error("--all needs --changed.");
      const root = resolve(options.root);
      const sourceFolders = readSettings(root).sourceFolders ?? {};
      const sourceRoots = Object.keys(sourceFolders);
      const log = createCliLogger({ category: "conventions", stream: process.stderr });
      // Git may list a renamed file under its old case. Use the casing on disk, and skip deleted files.
      const onDisk = (files: string[]) =>
        files
          .map((file) => exactCasePath(root, file))
          .filter((file): file is string => file !== undefined);
      const checkPath = createImportChecker(root, options.packageAlias);
      const since = options.all ? branchPoint(root) : "HEAD";
      const scan = () => {
        const all = new Set(onDisk(sourceFiles(root, ["."], true)));
        let selected = onDisk(sourceFiles(root, [options.path], true)).filter((file) =>
          all.has(file),
        );
        if (options.changed) {
          const git = (args: string[]) =>
            execFileSync("git", [...args, "-z", "--", options.path], {
              cwd: root,
              encoding: "utf8",
              maxBuffer: 64 * 1024 * 1024,
            }).split("\0");
          const changed = new Set(
            onDisk([
              ...git(["diff", "--name-only", since]),
              ...git(["ls-files", "--others", "--exclude-standard"]),
            ]),
          );
          selected = selected.filter((file) => changed.has(file));
        }
        const issues: Violation[] = [];
        const edits = new Map<Violation, { start: number; end: number; replacement: string }>();
        for (const file of selected.sort()) {
          issues.push(...checkFolder(file, sourceFolders));
          if (
            sourceDepth(file, sourceRoots) < 0 ||
            !/\.(?:tsx?|jsx?|mts|cts)$/.test(file) ||
            /\.d\.ts$/.test(file)
          )
            continue;
          try {
            issues.push(...inspect(root, file, all, checkPath, edits, sourceRoots));
          } catch (error) {
            issues.push({ file, message: String(error), rule: "parse-error", severity: "error" });
          }
        }
        return {
          edits,
          issues: selectViolations(
            issues.filter(
              (issue) =>
                !options.rule ||
                issue.rule === options.rule ||
                (options.rule === "import-paths" &&
                  ["relative-import", "deep-relative-import"].includes(issue.rule)),
            ),
            options.errors
              ? "error"
              : options.warnings
                ? "warning"
                : options.info
                  ? "info"
                  : undefined,
          ),
        };
      };
      // Rewrites the import specifiers that have edits. Returns how many were applied or proposed.
      const applyImportEdits = (
        issues: Violation[],
        edits: Map<Violation, { start: number; end: number; replacement: string }>,
        dryRun: boolean,
      ) => {
        const importIssues = issues.filter((issue) => edits.has(issue));
        for (const file of new Set(importIssues.map((issue) => issue.file))) {
          let source = readFileSync(resolve(root, file), "utf8");
          for (const edit of importIssues
            .filter((issue) => issue.file === file)
            .map((issue) => edits.get(issue)!)
            .sort((a, b) => b.start - a.start)) {
            source = source.slice(0, edit.start) + edit.replacement + source.slice(edit.end);
          }
          if (!dryRun) writeFileSync(resolve(root, file), source);
        }
        return importIssues.length;
      };
      const first = scan();
      let filtered = first.issues;
      if (options.fix && !options.dryRun) {
        // Rename first, so import rewrites are computed from the renamed files.
        const renamed = fixConventions(root, first.issues, sourceFiles(root, ["."], true), false);
        const second = scan();
        const imports = applyImportEdits(second.issues, second.edits, false);
        log.info(`${imports} import fix(es) applied`);
        log.info(
          `${renamed} filename fix(es) applied; rerun the checker to review remaining diagnostics.`,
        );
        filtered = scan().issues;
      } else if (options.dryRun) {
        const imports = applyImportEdits(first.issues, first.edits, true);
        log.info(`${imports} import fix(es) proposed`);
        const count = fixConventions(root, first.issues, sourceFiles(root, ["."], true), true);
        log.info(
          `${count} filename fix(es) proposed; rerun the checker to review remaining diagnostics.`,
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
