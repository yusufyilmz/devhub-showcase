import { describe, expect, it } from "vitest";

import { sourceFindings } from "./source.ts";

describe("health source", () => {
  it("runs just the active scans with a single traversal", () => {
    let count = 0;
    function* files(): Generator<[string, string]> {
      count++;
      yield ["index.ts", "// TODO hidden"];
    }
    const checks = sourceFindings(files(), ["todos", "file-size", "unrelated"]);
    expect(Object.keys(checks).sort()).toEqual(["file-size", "todos"]);
    expect(count).toBe(1);
    expect(JSON.stringify(checks)).not.toContain("hidden");
  });
  it("counts helper references, CSS variables and comments without copying comment contents", () => {
    const results = sourceFindings([
      ["style.css", ".used { color:var(--ok); } .gone{--ok:red; --dead:red;}"],
      ["helper.ts", 'const name = "used"; // FIXME private\n'.repeat(501)],
      ["other.ts", 'const name = "// TODO";'],
    ]);
    expect(results["dead-css"]?.findings).toEqual(["style.css .gone", "style.css --dead"]);
    expect(results.todos?.findings).toHaveLength(501);
    expect(results.todos?.findings[0]).toBe("helper.ts:1 FIXME");
    expect(results["file-size"]?.findings).toEqual(["helper.ts (501 lines)"]);
  });
});
