import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it, vi } from "vitest";

import { project } from "../../agents/skills/fixture.ts";
import { collect } from "./collect.ts";
import { markdown, prSummary, writePrSummary } from "./report.ts";
import { result, saveResult } from "./result.ts";
import * as turbo from "./turbo.ts";

vi.mock("./turbo.ts", () => ({ turboChecks: vi.fn() }));

describe("health collection", () => {
  it("writes the public summary only to the caller's output file", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const output = f.write("job output", "");
    const log = vi.spyOn(console, "info").mockImplementation(() => {});
    onTestFinished(() => log.mockRestore());
    const checks = [result("todos", ["private finding"], "private note")];
    writePrSummary(checks, output);
    const content = readFileSync(output, "utf8");
    expect(content).toContain(prSummary(checks));
    expect(content).not.toContain("private");
  });

  it("reports only the configured jobs, including partial results, and removes temporary data", () => {
    const names = ["lint:docs", "check:todos", "check:bundle-size", "check:new"];
    let scratch = "";
    vi.mocked(turbo.turboChecks).mockImplementationOnce((expected, dir) => {
      scratch = dir;
      saveResult(dir, result("todos", ["a.ts:1 FIXME"], "Review comments"));
      saveResult(dir, { ...result("bundle-size", [], "No build"), status: "skipped" });
      return expected.map((name) => ({
        findings: [],
        name,
        note: "",
        status: name === "check:todos" ? "review" : "pass",
      }));
    });
    const checks = collect(names);
    expect(checks.map(({ name }) => name)).toEqual(names);
    expect(checks.map(({ status }) => status)).toEqual(["pass", "review", "skipped", "pass"]);
    expect(markdown("date", checks)).toContain("a.ts:1 FIXME");
    const summary = prSummary(checks);
    expect(summary).toContain("| `check:todos` | review | 1 |");
    expect(summary).toContain("| `check:bundle-size` | skipped |");
    expect(summary).not.toContain("a.ts:1 FIXME");
    expect(summary).not.toContain("Review comments");
    expect(existsSync(scratch)).toBe(false);
  });

  it("keeps all results after a failed Turbo run and omits raw errors", () => {
    const names = Array.from({ length: 16 }, (_, index) => `check:job-${index}`);
    vi.mocked(turbo.turboChecks).mockImplementationOnce(() => {
      throw new Error("private output");
    });
    const checks = collect(names);
    expect(checks.map(({ name }) => name)).toEqual(names);
    expect(checks.every((item) => item.status === "incomplete")).toBe(true);
    expect(JSON.stringify(checks)).not.toContain("private output");
  });

  it("keeps an invalid collector response separate from findings and omits raw data", () => {
    vi.mocked(turbo.turboChecks).mockImplementationOnce((_expected, dir) => {
      writeFileSync(join(dir, "check%3Atodos.json"), "private data");
      return [result("todos", [], ""), result("env", [], "")];
    });
    const checks = collect(["check:todos", "check:env"]);
    expect(checks.map(({ status }) => status)).toEqual(["incomplete", "pass"]);
    expect(JSON.stringify(checks)).not.toContain("private data");
  });
});
