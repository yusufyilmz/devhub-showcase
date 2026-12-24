import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../../agents/skills/fixture.ts";

function kebab(cwd: string, ...args: string[]) {
  return spawnSync(
    process.execPath,
    [join(import.meta.dirname, "../../cli/index.ts"), "check", "kebab-folders", ...args],
    { cwd, encoding: "utf8" },
  );
}

describe("devtools check kebab-folders", () => {
  it("uses the caller's directory and previews nested moves without writing", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.write("pnpm-workspace.yaml", "packages: [packages/*]\n");
    const file = f.write("packages/demo/src/UserCard/IconSet/Badge.ts", "export {};");
    const original = 'import "./src/UserCard/IconSet/Badge";';
    const entry = f.write("packages/demo/index.ts", original);
    const cwd = join(f.root, "packages/demo");
    const preview = kebab(cwd, "src", "--dry-run");
    expect(preview.status, preview.stderr).toBe(0);
    expect(preview.stdout).toContain("Would rename 2 directories");
    expect(existsSync(file)).toBe(true);
    expect(readFileSync(entry, "utf8")).toBe(original);
    const run = kebab(cwd, "--root", "src", "--search", ".");
    expect(run.status, run.stderr).toBe(0);
    expect(existsSync(join(cwd, "src/user-card/icon-set/Badge.ts"))).toBe(true);
    expect(readFileSync(entry, "utf8")).toBe('import "./src/user-card/icon-set/Badge";');
  });

  it("fails before changing references if a destination is already occupied", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const source = f.write("src/UserCard/index.ts", "");
    f.write("src/user-card", "existing file");
    const entry = f.write("index.ts", 'import "./src/UserCard";');
    expect(kebab(f.root, "src").status).not.toBe(0);
    expect(existsSync(source)).toBe(true);
    expect(readFileSync(entry, "utf8")).toContain("UserCard");
  });
});
