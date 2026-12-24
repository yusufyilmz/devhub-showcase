import { spawnSync } from "node:child_process";

import { describe, expect, it } from "vitest";

import { project } from "../agents/skills/fixture.ts";

describe("skill validation commands", () => {
  it("rejects an absent inventory and ignores Markdown no agent reads", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const validate = () => f.run("./cli.ts", "validate");
    expect(validate().status).toBe(1);
    f.write("notes.md", "[missing](absent)");
    f.entry();
    expect(validate().status).toBe(0);
  });
  it("rejects missing links through the standalone CLI", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.entry("example", "[broken](./gone.md)");
    expect(f.run("../../checks/check-skills.ts").status).toBe(1);
  });
  it("rejects invalid names before scaffolding", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    expect(f.run("./cli.ts", "scaffold", "bad--name").status).toBe(1);
  });
});

describe("standalone execution", () => {
  it("documents options and keeps invalid JSON requests machine-readable", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const help = f.run("../../checks/check-skills.ts", "--help");
    expect(help.status).toBe(0);
    expect(help.stdout).toContain("Options:");
    expect(help.stdout).toContain("--fix");
    const error = f.run("../../checks/check-skills.ts", "--json", "--unknown");
    expect(error.status).toBe(1);
    expect(error.stderr).toBe("");
    expect(JSON.parse(error.stdout).findings[0].rule).toBe("input");
  });
  it("can be imported silently from a project without Git or a skills folder", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const script = f.write(
      "import.mjs",
      `import "${new URL("./check-skills.ts", import.meta.url).href}";`,
    );
    const result = spawnSync(process.execPath, [script], { cwd: f.root, encoding: "utf8" });
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout + result.stderr).toBe("");
  });
  it("previews only changed paths and reasons, rejecting repeated or empty roots", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.entry("valid", "", "name:    valid\ndescription: Check things.");
    const preview = f.run("../../checks/check-skills.ts", "--fix", "--dry-run");
    expect(preview.stdout.trim().split("\n")).toEqual([
      "Would format .agents/skills/valid/SKILL.md (YAML frontmatter)",
    ]);
    for (const flags of [
      ["--root", ""],
      ["--root", ".", "--root", "."],
    ]) {
      expect(f.run("../../checks/check-skills.ts", ...flags, "--fix").status).not.toBe(0);
    }
  });
  it("scaffolds a YAML-like name as a string and refuses a blank trigger", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    expect(
      f.run("./cli.ts", "scaffold", "true", "--description", "Check named templates").status,
    ).toBe(0);
    // A draft fails only on the TODOs left to complete.
    const draft = f.run("../../checks/check-skills.ts").stderr;
    const errors = draft.split("\n").filter((line) => line.includes("[error"));
    expect(errors.length).toBeGreaterThan(0);
    for (const error of errors) expect(error).toContain("[error placeholder]");
    expect(f.run("./cli.ts", "scaffold", "blank", "--description", "  ").status).toBe(1);
  });
});
