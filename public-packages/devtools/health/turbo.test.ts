import { describe, expect, it } from "vitest";

import { markdown } from "./report.ts";
import { summarize } from "./turbo.ts";

describe("health turbo", () => {
  it("reports missing or broken jobs separately and excludes grouping tasks", () => {
    const checks = summarize(
      [
        { taskId: "//#health:tasks" },
        { execution: { exitCode: 0 }, taskId: "//#lint:docs" },
        { execution: { exitCode: 127 }, taskId: "//#check:i18n" },
      ],
      ["lint:docs", "check:i18n", "check:duplicates"],
    );
    expect(checks.map(({ name, status }) => [name, status])).toEqual([
      ["lint:docs", "pass"],
      ["check:i18n", "incomplete"],
      ["check:duplicates", "incomplete"],
    ]);
  });
  it("keeps results after a nonzero exit without copying raw logs", () => {
    const checks = summarize(
      [
        { execution: { exitCode: 1 }, taskId: "//#check:unused:code" },
        { execution: { exitCode: 0 }, taskId: "//#check:links" },
        { taskId: "//#check:i18n" },
      ],
      ["check:unused:code", "check:links", "check:i18n"],
    );
    expect(checks.map((check) => check.status)).toEqual(["review", "pass", "incomplete"]);
    expect(markdown("date", checks)).toContain("pnpm check:unused:code");
  });
});
