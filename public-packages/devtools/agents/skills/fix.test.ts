import fs from "node:fs";

import { describe, expect, it } from "vitest";

import { parse } from "yaml";

import { fixSkills } from "./fix.ts";
import { project } from "./fixture.ts";
import { validateSkills } from "./validate.ts";

const cli = "./cli.ts";
describe("frontmatter fixes", () => {
  it.for(["\n", "\r\n"])(
    "preserves values, comments, body bytes, line endings and mode (%j)",
    (newline, { onTestFinished }) => {
      const f = project();
      onTestFinished(f.cleanup);
      const header = [
        "name:   example # keep",
        "description: |-",
        "  charge $$ and $&",
        "  and $1 plus $'",
        "metadata: {nested: 'yes'}",
        "extension:",
        "  arbitrary: true",
      ].join(newline);
      const body = `# Hello${newline}  unchanged $$  `;
      const file = f.write(
        ".agents/skills/example/SKILL.md",
        ["---", header, "---", body].join(newline),
      );
      fs.chmodSync(file, 0o640);
      const fix = () => f.run(cli, "validate", "--fix");
      expect(fix().status).toBe(0);
      const result = fs.readFileSync(file, "utf8");
      expect(result).not.toContain("name:   example");
      expect(result).toContain("# keep");
      expect(result.split(newline).join("")).not.toContain("\n");
      expect(result.endsWith(`${newline}---${newline}${body}`)).toBe(true);
      expect(parse(result.split(`${newline}---`)[0]?.slice(3) ?? "")).toEqual(parse(header));
      const stat = fs.statSync(file);
      expect(stat.mode & 0o777).toBe(0o640);
      expect(fix().status).toBe(0);
      expect(fs.statSync(file).ino).toBe(stat.ino);
      expect(fs.statSync(file).mtimeMs).toBe(stat.mtimeMs);
    },
  );
  it("only previews changes and blocks all writes on error", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const file = f.entry("example", "Notes\n", "name:   example\ndescription: Test fixtures.");
    const before = fs.readFileSync(file);
    const preview = f.run(cli, "validate", "--fix", "--dry-run");
    expect(preview.status).toBe(0);
    expect(preview.stdout).toContain("example/SKILL.md");
    expect(fs.readFileSync(file)).toEqual(before);
    f.entry("other", "[missing](gone.md)");
    expect(f.run(cli, "validate", "--fix").status).toBe(1);
    expect(fs.readFileSync(file)).toEqual(before);
  });
});

describe("batch safety", () => {
  it("preflights every file before changing an earlier one", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const first = f.entry("a", "A", "name:   a\ndescription: Check files.");
    const second = f.entry("b", "B", "name:   b\ndescription: Check files.");
    const before = fs.readFileSync(first);
    const validation = validateSkills(f.root);
    fs.appendFileSync(second, " changed while reviewing");
    expect(() => fixSkills(validation, false)).toThrow(/changed/i);
    expect(fs.readFileSync(first)).toEqual(before);
    expect(fs.readFileSync(second, "utf8")).toContain("changed while reviewing");
  });

  it("preserves folded YAML and comments, including files ending at the closing fence", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const file = f.write(
      ".agents/skills/folded/SKILL.md",
      [
        "---",
        "name:    folded",
        "description: >-",
        "  Fold these",
        "  two lines.",
        "# host setting",
        "disable-model-invocation: true",
        "---",
      ].join("\n"),
    );
    const result = f.run("../../checks/check-skills.ts", "--fix");
    expect(result.status, result.stderr).toBe(0);
    const next = fs.readFileSync(file, "utf8");
    expect(next).toContain("# host setting");
    expect(next.endsWith("\n---")).toBe(true);
    expect(parse(next.slice(4, -3))).toEqual({
      description: "Fold these two lines.",
      "disable-model-invocation": true,
      name: "folded",
    });
  });
});
