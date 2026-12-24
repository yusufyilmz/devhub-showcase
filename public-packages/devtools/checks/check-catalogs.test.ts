import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../agents/skills/fixture.ts";

describe("catalog checks", () => {
  it("checks all, named and configured UI catalogs without writing them", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.write("package.json", "{}");
    f.write("repo-cli.json", JSON.stringify({ uiPackage: "@example/widgets" }));
    f.write("pnpm-workspace.yaml", "packages: [packages/*]\n");
    f.write("packages/widgets/package.json", JSON.stringify({ name: "@example/widgets" }));
    f.write("packages/tools/package.json", JSON.stringify({ name: "@example/tools" }));

    const run = (...args: string[]) =>
      spawnSync(
        process.execPath,
        [join(import.meta.dirname, "check-catalogs.ts"), "--root", f.root, ...args],
        {
          cwd: f.root,
          encoding: "utf8",
        },
      );
    const all = run();
    expect(all.stderr).toContain("packages/widgets");
    expect(all.stderr).toContain("packages/tools");
    const ui = run("--ui");
    expect(ui.status).toBe(1);
    expect(ui.stderr).toContain("packages/widgets");
    expect(ui.stderr).not.toContain("packages/tools");
    const tools = run("--package", "@example/tools");
    expect(tools.stderr).toContain("packages/tools");
    expect(tools.stderr).not.toContain("packages/widgets");
    expect(run("--ui", "--package", "@example/tools").stderr).toContain("cannot be used");
    expect(existsSync(join(f.root, "packages/widgets/CATALOG.md"))).toBe(false);
  });
});
