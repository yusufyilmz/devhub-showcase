import { describe, expect, it } from "vitest";

import { project } from "./fixture.ts";

describe("skill audit", () => {
  it("finds similar triggers and repeated instructions with locations but omits examples and generated routes", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const repeated =
      "Review the input carefully before running verification. Record the files and commands you checked and explain remaining issues to the reviewer.";
    const example =
      "Run the same thing on a staging server after creating a test user. Confirm all actions with another reviewer before continuing.";
    const shared =
      "When reviewing database schema migrations and checking migration compatibility.";
    f.entry(
      "one",
      `${repeated}\n\n\`\`\`md\n${example}\n\`\`\``,
      `name: one\ndescription: ${shared}`,
    );
    f.entry("two", `\`\`\`md\n${example}\n\`\`\``, `name: two\ndescription: ${shared}`);
    f.write("AGENTS.md", `${repeated}\n\n## Skill Map\n\n${example}\n\n## Conventions\n`);
    const result = f.run("../../checks/check-skills.ts", "--json", "--audit");
    expect(result.status).toBe(0);
    const json = JSON.parse(result.stdout);
    expect(json.encoding).toBe("cl100k_base");
    expect(json.findings).toHaveLength(2);
    expect(json.findings).toContainEqual(
      expect.objectContaining({ relatedLine: 1, relatedPath: "AGENTS.md" }),
    );
    expect(json.findings).toContainEqual(
      expect.objectContaining({ suggestion: expect.stringMatching(/trigger|scope/i) }),
    );
  });
});

describe("advisory references", () => {
  it("flags ambiguous resource mentions and stale examples only in audit mode", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.entry(
      "sample",
      [
        "See `scripts/unknown.mjs` for context.",
        "Example: `node scripts/old.mjs`.",
        "Example: `node scripts/$NAME.mjs`.",
        "See `scripts/current.mjs` for context.",
      ].join("\n"),
    );
    f.write(".agents/skills/sample/scripts/current.mjs", "throw Error()");
    const regular = f.run("../../checks/check-skills.ts", "--json");
    expect(JSON.parse(regular.stdout).findings).toEqual([]);
    const audit = f.run("../../checks/check-skills.ts", "--audit", "--json");
    expect(audit.status).toBe(0);
    expect(JSON.parse(audit.stdout).findings.map((x: { rule: string }) => x.rule)).toEqual([
      "ambiguous-resource",
      "stale-example",
    ]);
  });
});
