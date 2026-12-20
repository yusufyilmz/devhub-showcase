import fs from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "./fixture.ts";
import { validateSkills } from "./validate.ts";

describe("portable skill fields", () => {
  it.for([
    ["name: bad--name", "name"],
    ["name: other", "folder"],
    ["name: true", "name"],
    ["name: 42", "name"],
    ["name: a-", "name"],
    ["name: -a", "name"],
    ["name: A", "name"],
    [`name: ${"a".repeat(65)}`, "name"],
    ["description: true", "description"],
    ["description: '  '", "description"],
    [`description: ${"x".repeat(1025)}`, "description"],
    ["license: 12", "license"],
    ["allowed-tools: []", "allowed-tools"],
    ["metadata: {version: 1}", "metadata"],
    ["metadata: {3: text}", "metadata"],
    ["compatibility: ''", "compatibility"],
    [`compatibility: ${"a".repeat(501)}`, "compatibility"],
    ["name: [", "yaml"],
    ["- item", "yaml"],
    ["{}", "name"],
    ["name: example\nname: example", "yaml"],
  ] as const)("rejects %s", ([field, rule], { onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.entry("example", "", field);
    expect(validateSkills(f.root).findings).toContainEqual(
      expect.objectContaining({ rule, severity: "error" }),
    );
  });
  it("accepts inclusive limits, string metadata and host extensions", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const name = "a".repeat(64);
    f.entry(
      name,
      "",
      [
        `name: ${name}`,
        `description: ${"🦋".repeat(1024)}`,
        `compatibility: ${"x".repeat(500)}`,
        "allowed-tools: Read Edit",
        "license: MIT",
        "metadata: {version: '1'}",
        "disable-model-invocation: true",
      ].join("\n"),
    );
    expect(validateSkills(f.root).findings).toEqual([]);
  });
  it("names both files for collisions", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.entry();
    f.entry("other", "", "name: example\ndescription: Check files");
    expect(validateSkills(f.root).findings).toContainEqual(
      expect.objectContaining({
        path: ".agents/skills/other/SKILL.md",
        relatedPath: ".agents/skills/example/SKILL.md",
        rule: "duplicate",
      }),
    );
  });
});

describe("inventory", () => {
  it.for(["README.md", "skill.md", "Skill.md"])(
    "requires exact SKILL.md, found %s",
    (name, { onTestFinished }) => {
      const f = project();
      onTestFinished(f.cleanup);
      f.write(`.agents/skills/example/${name}`, "# Notes");
      expect(validateSkills(f.root).findings.map((x) => x.rule)).toContain("entry");
    },
  );
  it("rejects empty roots, ignores managed links and never follows other symlinks", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.write(".agents/skills/.gitignore", "# pnpm\n/vendor\n# pnpm end\n");
    const dir = join(f.root, ".agents/skills");
    fs.symlinkSync("../../node_modules/vendor/skills/vendor", join(dir, "vendor"));
    expect(validateSkills(f.root).findings.map((x) => x.rule)).toEqual(["empty"]);
    f.entry();
    f.write("outside/SKILL.md", "bad");
    fs.symlinkSync("../../outside", join(dir, "external"));
    expect(validateSkills(f.root).findings.map((x) => x.rule)).toEqual(["symlink"]);
    fs.symlinkSync("../../../outside", join(dir, "example/assets"));
    expect(validateSkills(f.root).files).toHaveLength(1);
  });
  it.for(["missing", "../missing", "skills", "../.agents", "../../outside"])(
    "checks required aliases (%s) and present optional aliases",
    (target, { onTestFinished }) => {
      const f = project();
      onTestFinished(f.cleanup);
      f.entry();
      f.write(
        "repo-cli.json",
        JSON.stringify({
          skills: { optionalAliases: [".cursor/skills"], requiredAliases: [".claude/skills"] },
        }),
      );
      const link = join(f.root, ".claude/skills");
      fs.mkdirSync(join(f.root, ".claude"));
      if (target !== "missing") fs.symlinkSync(target, link);
      expect(validateSkills(f.root).findings.map((x) => x.rule)).toEqual(["alias"]);
      if (target !== "missing") fs.unlinkSync(link);
      fs.symlinkSync("../.agents/skills", link);
      expect(validateSkills(f.root).findings).toEqual([]);
      f.write(".cursor/skills", "wrong");
      expect(validateSkills(f.root).findings.map((x) => x.rule)).toEqual(["alias"]);
    },
  );
});

describe("active instructions", () => {
  it("validates links, anchors, images and literal commands with line numbers", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.entry(
      "example",
      [
        "[missing](other.md)",
        "![img](gone.png)",
        "[bad](#missing)",
        "Run `node scripts/missing.mjs`.",
        "```sh",
        "bash 'scripts/test me.sh'",
        "```",
        "Use `templates/missing.md`.",
        "TODO: finish this",
        "`import {Item} from '@old/ui/item'`",
        "pnpm --filter @old/ui build",
      ].join("\n"),
    );
    f.write(
      "repo-cli.json",
      JSON.stringify({ skills: { retiredPackages: { "@old/ui": "@new/ui" } } }),
    );
    const issues = validateSkills(f.root).findings;
    expect(issues.map((x) => [x.rule, x.line])).toEqual([
      ["local-link", 5],
      ["local-link", 6],
      ["local-link", 7],
      ["resource", 8],
      ["resource", 10],
      ["resource", 12],
      ["placeholder", 13],
      ["retired", 14],
      ["retired", 15],
    ]);
    expect(issues.at(-1)?.suggestion).toContain("@new/ui");
  });
  it("allows examples, dynamic paths, quoted markers, migrations, valid scripts and anchors", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.entry(
      "example",
      [
        "# Good",
        "[ok](#good)",
        "`TODO` is a marker.",
        "Example: `node scripts/missing.mjs`",
        "```example",
        "TODO",
        "```",
        "> TODO: example",
        "Previously migrated from @old/ui.",
        "node scripts/$NAME",
        "Use {{name}} and <name>.",
        "Run `node 'scripts/test me.mjs'`.",
        "bash tools/test.sh",
        "Use `templates/item.md`.",
        "<!-- TODO: ignored -->",
      ].join("\n"),
    );
    f.write(".agents/skills/example/scripts/test me.mjs", "throw Error()");
    f.write(".agents/skills/example/templates/item.md", "{{name}}");
    f.write("tools/test.sh", "exit 1");
    f.write(
      "repo-cli.json",
      JSON.stringify({ skills: { retiredPackages: { "@old/ui": "@new/ui" } } }),
    );
    expect(validateSkills(f.root).findings).toEqual([]);
  });
});
