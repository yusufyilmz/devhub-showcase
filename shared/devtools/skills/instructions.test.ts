import { describe, expect, it } from "vitest";

import { project } from "./fixture.ts";
import { validateSkills } from "./validate.ts";

describe("instruction boundaries", () => {
  it("isolates examples and flags live commands even after introductory prose", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.entry(
      "example",
      [
        "Before publishing, run `node scripts/verify.mjs`.",
        "Before release, TODO: write the migration.",
        "Run `node ./tools/check.mjs`.",
        "Run `node ./scripts/local.mjs`.",
        "```sh",
        "# node scripts/old.mjs",
        "node --test scripts/run.test.mjs",
        "```",
        "Example: `pnpm --filter @old/ui build`.",
        "Migrate from '@old/ui' to '@new/ui'.",
        "Do not import from '@old/ui'.",
        "Run `pnpm --filter @old/ui-copy build`.",
        "Use `templates/letter.md`.",
        "Run `node scripts/asset-$NAME.js`.",
      ].join("\n"),
    );
    f.write(
      "repo-cli.json",
      JSON.stringify({ skills: { retiredPackages: { "@old/ui": "@new/ui" } } }),
    );
    f.write("tools/check.mjs", "throw Error()");
    f.write(".agents/skills/example/scripts/local.mjs", "throw Error()");
    const findings = validateSkills(f.root).findings;
    expect(findings.map(({ line, rule }) => [line, rule])).toEqual([
      [5, "resource"],
      [6, "placeholder"],
      [11, "resource"],
      [17, "resource"],
    ]);
  });

  it("does not interpret templates, quoted migration examples or shell variables as commands", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.entry(
      "example",
      [
        "The old example was `import Foo from '@old/ui'`.",
        "An example command is `node scripts/example.mjs`.",
        "Use `node scripts/$TASK.mjs`.",
        "```sh",
        "echo 'node scripts/example.mjs'",
        "```",
      ].join("\n"),
    );
    f.write(
      "repo-cli.json",
      JSON.stringify({ skills: { retiredPackages: { "@old/ui": "@new/ui" } } }),
    );
    expect(validateSkills(f.root).findings).toEqual([]);
  });
});
