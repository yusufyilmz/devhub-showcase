import fs from "node:fs";

import { describe, expect, it } from "vitest";

import { project } from "./fixture.ts";

describe("reporting and exit codes", () => {
  it("reports invalid content deterministically without including file contents or absolute paths", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.entry("a", "[broken](missing.md)\n", "description: private fixture text");
    const run = () => f.run("../../checks/check-skills.ts", "--json", "--root", f.root);
    const first = run();
    expect(first.status).toBe(1);
    expect(first.stdout).toBe(run().stdout);
    expect(first.stdout).not.toContain(f.root);
    expect(first.stdout).not.toContain("private fixture text");
    const output = JSON.parse(first.stdout);
    expect(output.schemaVersion).toBe(1);
    expect(output.totals.errors).toBe(2);
    expect(output.findings.map((item: { rule: string }) => item.rule)).toEqual([
      "name",
      "local-link",
    ]);
  });
  it("rejects ambiguous writes", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const file = f.entry("valid", "", "name:    valid\ndescription: Check things.");
    const before = fs.readFileSync(file);
    for (const flags of [
      ["--dry-run"],
      ["--audit", "--fix"],
      ["--json", "--fix"],
      ["--strict", "--fix"],
      ["--fix", "--unknown"],
    ]) {
      expect(f.run("../../checks/check-skills.ts", ...flags).status).not.toBe(0);
      expect(fs.readFileSync(file)).toEqual(before);
    }
  });
  it("keeps advisory checks optional and makes warnings fail only when strict", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.entry("one", "example ".repeat(5100), "name: one\ndescription: Help.");
    const normal = f.run("../../checks/check-skills.ts", "--json");
    expect(normal.status).toBe(0);
    expect(JSON.parse(normal.stdout).findings.map((item: { rule: string }) => item.rule)).toEqual([
      "bytes",
    ]);
    const audited = f.run("../../checks/check-skills.ts", "--audit", "--json");
    expect(audited.status).toBe(0);
    expect(JSON.parse(audited.stdout).totals.warnings).toBeGreaterThanOrEqual(2);
    expect(f.run("../../checks/check-skills.ts", "--audit", "--strict").status).toBe(1);
  });
});

describe("diagnostic scope", () => {
  it("reports local targets without exposing query strings or absolute paths", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.entry(
      "one",
      `[missing](other.md?private=private-value)\n[bad](</${f.root.slice(1)}/lost.md>)`,
    );
    const result = f.run("../../checks/check-skills.ts", "--json");
    expect(result.status).toBe(1);
    expect(result.stdout).not.toContain("private-value");
    expect(result.stdout).not.toContain(f.root);
    expect(JSON.parse(result.stdout).findings[0]).toMatchObject({
      fixable: false,
      relatedPath: ".agents/skills/one/other.md",
    });
  });
  it("warns once for long entries and reports excessive bytes independently", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.entry("one", "x\n".repeat(501));
    f.entry("two", "x\n".repeat(801));
    f.write(".agents/skills/one/references/guide.md", "x".repeat(20_001));
    f.write(".agents/skills/two/references/limit.md", "x".repeat(20_000));
    const result = f.run("../../checks/check-skills.ts", "--json");
    expect(result.status).toBe(0);
    expect(
      JSON.parse(result.stdout)
        .findings.map((item: { rule: string }) => item.rule)
        .sort(),
    ).toEqual(["bytes", "lines", "lines"]);
  });
});
