import type { auditSkills } from "./audit.ts";
import type { Validation } from "./validate.ts";

export interface Finding {
  fixable: boolean;
  line: number;
  message: string;
  path: string;
  relatedLine?: number;
  relatedPath?: string;
  rule: string;
  severity: "error" | "warning";
  suggestion: string;
}

export function finding(
  path: string,
  rule: string,
  message: string,
  suggestion: string,
  line = 1,
): Finding {
  return { fixable: false, line, message, path, rule, severity: "error", suggestion };
}
export function warning(...args: Parameters<typeof finding>): Finding {
  return { ...finding(...args), severity: "warning" };
}
export function sortFindings(findings: Finding[]) {
  return findings.sort(
    (a, b) =>
      a.path.localeCompare(b.path, "en") || a.line - b.line || a.rule.localeCompare(b.rule, "en"),
  );
}

export function report(
  result: Pick<Validation, "findings" | "entries" | "files">,
  audit?: ReturnType<typeof auditSkills>,
  scope = "full",
) {
  const findings = sortFindings([...result.findings, ...(audit?.findings ?? [])]);
  const errors = findings.filter((f) => f.severity === "error").length;
  return {
    schemaVersion: 1,
    scope,
    totals: {
      errors,
      files: result.files.length,
      skills: result.entries,
      warnings: findings.length - errors,
    },
    ...(audit && {
      encoding: audit.encoding,
      entries: audit.entries,
      entryTokens: audit.entryTokens,
    }),
    findings,
  };
}

export function printReport(result: ReturnType<typeof report>, json = false) {
  if (json) {
    console.log(JSON.stringify(result));
    return;
  }
  for (const f of result.findings) {
    const related = f.relatedPath
      ? ` (see ${f.relatedPath}${f.relatedLine ? `:${f.relatedLine}` : ""})`
      : "";
    console.error(
      `${f.path}:${f.line} [${f.severity} ${f.rule}] ${f.message}${related} ${f.suggestion}`,
    );
  }
  const { skills, files, errors, warnings } = result.totals;
  console.log(
    `Checked ${skills} skills and ${files} documents. ${errors} errors, ${warnings} warnings.`,
  );
  if (result.entries) {
    for (const entry of result.entries)
      console.log(`${entry.tokens} tokens (${entry.bodyTokens} body) ${entry.path}`);
    console.log(`${result.entryTokens} estimated entry tokens (${result.encoding}).`);
  }
}
