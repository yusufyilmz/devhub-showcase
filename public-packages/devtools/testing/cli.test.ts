import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../agents/skills/fixture.ts";

function testing(cwd: string, ...args: string[]) {
  return spawnSync(
    process.execPath,
    [join(import.meta.dirname, "../cli/index.ts"), "testing", ...args],
    { cwd, encoding: "utf8" },
  );
}

describe("devtools testing", () => {
  it("lists the command under the name it is run with", () => {
    const help = testing(import.meta.dirname, "--help");

    expect(help.status, help.stderr).toBe(0);
    expect(help.stdout).toContain("Usage: devtools testing [options] [command]");
    expect(help.stdout).toMatch(/^ {2}transform-mocks /m);
  });

  it("previews string mocks and rewrites them only with --write", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const file = f.write("src/view.test.ts", 'vi.mock("./view", () => ({}));\n');

    const preview = testing(f.root, "transform-mocks", ".");
    expect(preview.status, preview.stderr).toBe(0);
    expect(preview.stdout).toContain("Would update src/view.test.ts");
    expect(readFileSync(file, "utf8")).toBe('vi.mock("./view", () => ({}));\n');

    const written = testing(f.root, "transform-mocks", ".", "--write");
    expect(written.status, written.stderr).toBe(0);
    expect(readFileSync(file, "utf8")).toBe('vi.mock(import("./view"), () => ({}));\n');
  });

  it("stays in the folder it is run from and skips .claude worktrees", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.write("pnpm-workspace.yaml", "packages: [apps/*]\n");
    const mock = 'vi.mock("./view", () => ({}));\n';
    f.write("apps/one/src/own.test.ts", mock);
    f.write("apps/two/src/other.test.ts", mock);
    f.write("apps/one/.claude/worktrees/copy/copied.test.ts", mock);

    const preview = testing(join(f.root, "apps/one"), "transform-mocks", ".");

    expect(preview.status, preview.stderr).toBe(0);
    expect(preview.stdout).toContain("Would update src/own.test.ts");
    expect(preview.stdout).not.toContain("other.test.ts");
    expect(preview.stdout).not.toContain("copied.test.ts");
  });
});
