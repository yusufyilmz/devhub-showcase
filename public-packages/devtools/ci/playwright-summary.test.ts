import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../agents/skills/fixture.ts";
import { summarize } from "./playwright-summary.ts";

const stats = { expected: 3, flaky: 0, skipped: 1, unexpected: 0 };

describe("summarize", () => {
  it("writes the requested summary and job output files", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const output = f.write("job output", "");
    const summary = f.write("step summary", "");
    const report = f.write("report.json", JSON.stringify({ stats, suites: [] }));
    const result = spawnSync(
      process.execPath,
      [
        join(import.meta.dirname, "playwright-summary.ts"),
        "Browser",
        report,
        "--github-output",
        output,
        "--step-summary",
        summary,
      ],
      { encoding: "utf8", env: { NODE_ENV: "test" } },
    );
    expect(result.status, result.stderr).toBe(0);
    expect(readFileSync(summary, "utf8")).toBe(result.stdout);
    expect(readFileSync(output, "utf8")).toContain(result.stdout);
  });

  it("reports a passing run", () => {
    const text = summarize("E2E", { stats, suites: [] });

    expect(text).toContain("### ✅ E2E");
    expect(text).toContain("3 passed, 0 failed, 0 flaky, 1 skipped");
  });

  it("lists failed and flaky tests from nested suites", () => {
    const text = summarize("E2E", {
      stats: { ...stats, flaky: 1, unexpected: 1 },
      suites: [
        {
          suites: [
            {
              specs: [
                { tests: [{ projectName: "desktop", status: "unexpected" }], title: "loads" },
                { tests: [{ projectName: "mobile", status: "flaky" }], title: "scrolls" },
                { tests: [{ projectName: "desktop", status: "expected" }], title: "works" },
              ],
              title: "Home",
            },
          ],
          title: "home.spec.ts",
        },
      ],
    });

    expect(text).toContain("### ❌ E2E");
    expect(text).toContain("- failed: `[desktop] home.spec.ts › Home › loads`");
    expect(text).toContain("- flaky: `[mobile] home.spec.ts › Home › scrolls`");
    expect(text).not.toContain("works");
  });

  it("caps the list", () => {
    const specs = Array.from({ length: 25 }, (_, index) => ({
      tests: [{ projectName: "desktop", status: "unexpected" }],
      title: `case ${index}`,
    }));
    const text = summarize("E2E", {
      stats: { ...stats, unexpected: 25 },
      suites: [{ specs, title: "a.spec.ts" }],
    });

    expect(text).toContain("…and 5 more");
  });

  it("fails a run with errors outside tests", () => {
    const text = summarize("E2E", { errors: [{}], stats, suites: [] });

    expect(text).toContain("### ❌ E2E");
  });

  it("says when there is no report", () => {
    expect(summarize("E2E", null)).toContain("No report was produced");
  });
});
