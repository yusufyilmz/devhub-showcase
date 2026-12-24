import { spawnSync } from "node:child_process";
import { chmodSync } from "node:fs";
import { delimiter, join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../agents/skills/fixture.ts";
import { configFile } from "../shared/configs.ts";

describe("docs CLI", () => {
  it("passes literal Markdown paths without expanding the configured globs", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.write("package.json", "{}");
    const bin = f.write("pnpm", '#!/bin/sh\nprintf "%s\\n" "$@"\n');
    chmodSync(bin, 0o755);
    const file = "docs/guide [1].mdx";
    const result = spawnSync(
      process.execPath,
      [join(import.meta.dirname, "check-docs.ts"), "lint", "--fix", "--no-globs", file],
      {
        cwd: f.root,
        encoding: "utf8",
        env: { ...process.env, PATH: f.root + delimiter + process.env.PATH },
      },
    );
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout.trim().split("\n")).toEqual([
      "exec",
      "markdownlint-cli2",
      "--config",
      configFile(".markdownlint-cli2.jsonc", f.root),
      "--fix",
      "--no-globs",
      `:${file}`,
    ]);
  });
});
