import { describe, expect, it } from "vitest";

import { formatCheckConsole, publicCheckReport } from "./presentation";

describe("CLI check presentation", () => {
  it("deduplicates Knip files and retains line and column details", () => {
    const report = {
      engine: "knip",
      native: {
        files: ["a.ts", "a.ts"],
        issues: [{ exports: [{ col: 3, line: 2, name: "unused" }], file: "b.ts" }],
      },
      summary: "Results\nraw details",
    };
    expect(publicCheckReport(report)).toMatchObject({ findingCount: 2 });
    expect(formatCheckConsole(report, false)).toBe(
      "Results\na.ts files: unused file\nb.ts:2:3 exports: unused",
    );
  });
  it("groups sorted diagnostics without changing the engine report", () => {
    const issue = { file: "a.md", message: "broken", rule: "link", severity: "error" };
    const issues = [
      { ...issue, line: 4 },
      { ...issue, line: 1 },
    ];
    const report = {
      engine: "links",
      native: { checks: { localFindings: 2, networkEnabled: false }, issues, totalFiles: 1 },
      summary: "Links",
    };
    expect(formatCheckConsole(report)).toBe(
      "Links\nLocal validation: 1 file(s), 2 finding(s)\nNetwork: disabled (--no-external)\n\na.md\n  error link:1: broken\n  error link:4: broken",
    );
    expect(issues[0]?.line).toBe(4);
  });
  it("preserves multiline output for other engines", () => {
    expect(formatCheckConsole({ engine: "duplicates", summary: "first\nsecond" })).toBe(
      "first\nsecond",
    );
  });
});
