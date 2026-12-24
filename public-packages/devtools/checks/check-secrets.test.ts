import { describe, expect, it } from "vitest";

import { project } from "../agents/skills/fixture.ts";

describe("secrets CLI", () => {
  it("reports only file names, including files named secrets.ts", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const token = ["sk", "live", "example"].join("_");
    f.write("src/secrets.ts", token);
    f.write("dist/output.js", token);
    const result = f.run("../../checks/check-secrets.ts", "--worktree");
    expect(result.status).toBe(1);
    const output = result.stdout + result.stderr;
    expect(output).toContain("src/secrets.ts");
    expect(output).not.toContain(token);
    expect(output).not.toContain("dist/output.js");
    expect(f.run("../../checks/check-secrets.ts", "--worktree", "dist").status).toBe(1);
  });
});
