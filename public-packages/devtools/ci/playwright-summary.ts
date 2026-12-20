import { appendFileSync, existsSync, readFileSync } from "node:fs";

import { Command } from "commander";

const listLimit = 20;

type Suite = {
  title: string;
  suites?: Suite[];
  specs?: { title: string; tests: { projectName: string; status: string }[] }[];
};

export type Report = {
  stats: { expected: number; unexpected: number; flaky: number; skipped: number };
  suites: Suite[];
  errors?: unknown[];
};

function problems(suite: Suite, parents: string[]): string[] {
  const path = [...parents, suite.title];
  const own = (suite.specs ?? []).flatMap((spec) =>
    spec.tests
      .filter((test) => test.status === "unexpected" || test.status === "flaky")
      .map((test) => {
        const label = test.status === "flaky" ? "flaky" : "failed";
        const name = [...path, spec.title].join(" › ").replaceAll("`", "'");
        return `- ${label}: \`[${test.projectName}] ${name}\``;
      }),
  );
  return [...own, ...(suite.suites ?? []).flatMap((child) => problems(child, path))];
}

export function summarize(title: string, report: Report | null) {
  if (!report) return `### ❌ ${title}\n\nNo report was produced.`;
  const { expected, unexpected, flaky, skipped } = report.stats;
  const errors = report.errors?.length ?? 0;
  const list = report.suites.flatMap((suite) => problems(suite, []));
  const lines = [
    `### ${unexpected || errors ? "❌" : "✅"} ${title}`,
    "",
    `${expected} passed, ${unexpected} failed, ${flaky} flaky, ${skipped} skipped`,
  ];
  if (errors) lines.push("", `${errors} error(s) outside tests. See the run log.`);
  if (list.length) lines.push("", ...list.slice(0, listLimit));
  if (list.length > listLimit) lines.push(`- …and ${list.length - listLimit} more`);
  return lines.join("\n");
}

type SummaryOptions = { githubOutput?: string; stepSummary?: string };

function writeSummary(title: string, file: string, { githubOutput, stepSummary }: SummaryOptions) {
  const report = existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as Report) : null;
  const text = summarize(title, report);
  console.log(text);
  if (stepSummary) appendFileSync(stepSummary, `${text}\n`);
  if (githubOutput) {
    const end = `summary-${crypto.randomUUID()}`;
    appendFileSync(githubOutput, `summary<<${end}\n${text}\n${end}\n`);
  }
}

export const playwrightSummary = new Command("playwright-summary")
  .description("Print a Markdown summary of Playwright results")
  .argument("<title>", "Heading for the report")
  .argument("<report>", "Playwright JSON report")
  .option("--github-output <file>", "Append the summary step output for GitHub Actions")
  .option("--step-summary <file>", "Append Markdown to the GitHub Actions step summary")
  .action(writeSummary);

if (import.meta.main) playwrightSummary.parse();
