import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../agents/skills/fixture.ts";

const report = JSON.stringify({
  stats: { expected: 2, flaky: 0, skipped: 0, unexpected: 0 },
  suites: [],
});

describe("CI reports", () => {
  it("writes Markdown and GitHub outputs only to the requested files", ({ onTestFinished }) => {
    const client = project();
    onTestFinished(client.cleanup);
    client.write("browser results.json", report);
    const result = client.run(
      "../../cli/index.ts",
      "ci",
      "playwright-summary",
      "Browser tests",
      "browser results.json",
      "--step-summary",
      "step.md",
      "--github-output",
      "job.txt",
    );
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain("### ✅ Browser tests");
    expect(result.stdout).toContain("2 passed");
    expect(readFileSync(join(client.root, "step.md"), "utf8")).toBe(result.stdout);
    expect(readFileSync(join(client.root, "job.txt"), "utf8")).toContain(result.stdout);
  });

  it("selects an app from rules given on the command line", ({ onTestFinished }) => {
    const client = project();
    onTestFinished(client.cleanup);
    const rules = ["--app", "web", "--app-path", "apps/web/", "--shared-path", "libs/"];
    const run = (...paths: string[]) =>
      client.run("../../cli/index.ts", "ci", "changes", "--paths", ...rules, ...paths);
    expect(run("apps/web/page.tsx").stdout.trim()).toBe('{"web":true}');
    expect(run("libs/a.ts").stdout.trim()).toBe('{"web":true}');
    expect(run("pnpm-lock.yaml").stdout.trim()).toBe('{"web":true}');
    expect(run("apps/api/a.ts", "docs/a.md").stdout.trim()).toBe('{"web":false}');
    expect(client.run("../../cli/index.ts", "ci", "changes", "--paths", "a.ts").status).not.toBe(0);
  });

  it("writes an HTML report with local baselines and a default output path", ({
    onTestFinished,
  }) => {
    const client = project();
    onTestFinished(client.cleanup);
    client.write("results.json", report);
    client.write("screenshots/mobile/home.png", "sample");
    const result = client.run(
      "../../cli/index.ts",
      "ci",
      "visual-report",
      "results.json",
      "screenshots",
    );
    expect(result.status, result.stderr).toBe(0);
    const html = readFileSync(join(client.root, "visual-report.html"), "utf8");
    expect(html).toContain("No differences");
    expect(html).toContain("home.png");
    expect(html).toContain("data:image/png;base64,c2FtcGxl");
  });

  it("distinguishes an absent report from a malformed one", ({ onTestFinished }) => {
    const client = project();
    onTestFinished(client.cleanup);
    const summary = () =>
      client.run("../../cli/index.ts", "ci", "playwright-summary", "E2E", "run.json");
    expect(summary().stdout).toContain("No report was produced");
    client.write("run.json", "private fixture data");
    const result = summary();
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain("Invalid Playwright JSON report.");
    expect(result.stderr).not.toContain("private fixture data");
  });
});
