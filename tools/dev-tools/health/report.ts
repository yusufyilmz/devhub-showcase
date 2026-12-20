import { randomUUID } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

import type { Check } from "./result.ts";

export const output = "reports/health";

export function previousBundle(): Check | undefined {
  const path = `${output}/latest.json`;
  if (!existsSync(path)) return;
  return JSON.parse(readFileSync(path, "utf8")).checks.find(
    (check: Check) => check.name === "check:bundle-size",
  );
}

export function totals(checks: Check[]) {
  const count = (status: Check["status"]) =>
    checks.filter((check) => check.status === status).length;
  return `${checks.length} checks, ${count("pass")} passed, ${count("review")} for review, ${count("skipped")} skipped, ${count("incomplete")} incomplete`;
}

// Keep file paths, source text and raw tool output out of public comments.
export function prSummary(checks: Check[]) {
  return [
    totals(checks),
    "",
    "| Check | Status | Findings |",
    "| --- | --- | ---: |",
    ...checks.map(
      ({ name, status, findings }) => `| \`${name}\` | ${status} | ${findings.length || "—"} |`,
    ),
  ].join("\n");
}

export function writePrSummary(checks: Check[]) {
  const summary = prSummary(checks);
  console.info(summary);
  if (!process.env.GITHUB_OUTPUT) return;
  const delimiter = randomUUID();
  appendFileSync(process.env.GITHUB_OUTPUT, `summary<<${delimiter}\n${summary}\n${delimiter}\n`);
}

export function markdown(date: string, checks: Check[]) {
  const lines = [
    "# Repository health",
    "",
    date,
    "",
    totals(checks),
    "",
    "| Check | Status | Notes |",
    "| --- | --- | --- |",
  ];
  for (const { name, status, note, findings } of checks) {
    lines.push(
      `| \`${name}\` | ${status} | ${findings.length ? `${findings.length} findings. ` : ""}${note} |`,
    );
  }
  for (const { name, findings } of checks) {
    if (!findings.length) continue;
    lines.push("", `## ${name}`, "", ...findings.slice(0, 40).map((item) => `- \`${item}\``));
    if (findings.length > 40)
      lines.push("", `See latest.json for all ${findings.length} findings.`);
  }
  return `${lines.join("\n")}\n`;
}

export function writeReport(checks: Check[]) {
  const date = new Date().toISOString();
  mkdirSync(output, { recursive: true });
  writeFileSync(`${output}/latest.json`, `${JSON.stringify({ checks, date }, null, 2)}\n`);
  writeFileSync(`${output}/latest.md`, markdown(date, checks));
}
