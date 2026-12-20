import { spawnSync } from "node:child_process";
import { chmodSync } from "node:fs";
import { delimiter, join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../skills/fixture.ts";

function lint(args: readonly string[]) {
  const f = project();
  try {
    f.write("package.json", "{}");
    const bin = f.write("pnpm", '#!/bin/sh\nprintf "%s\\n" "$@"\nexit 3\n');
    chmodSync(bin, 0o755);
    return spawnSync(process.execPath, [join(import.meta.dirname, "check-lint.ts"), ...args], {
      cwd: f.root,
      encoding: "utf8",
      env: { ...process.env, PATH: f.root + delimiter + process.env.PATH },
    });
  } finally {
    f.cleanup();
  }
}

describe("lint CLI", () => {
  it.each([
    [[], ["run", "lint"]],
    [
      ["--format", "--verbose"],
      ["exec", "biome", "format", ".", "--verbose"],
    ],
    [
      ["--assist"],
      ["exec", "biome", "check", "--formatter-enabled=false", "--linter-enabled=false", "."],
    ],
    [["--packages"], ["run", "lint:packages"]],
    [["--strict"], ["exec", "turbo", "run", "//#check:strict:tasks", "--env-mode=loose"]],
    [
      ["--strict", "--biome"],
      ["exec", "biome", "ci", "--error-on-warnings", "."],
    ],
  ] as const)("runs %j and preserves its exit status", (args, expected) => {
    const result = lint(args);
    expect(result.status, result.stderr).toBe(3);
    expect(result.stdout.trim().split("\n")).toEqual(expected);
  });

  it.each([
    [["--format", "--assist"]],
    [["--assist", "--packages"]],
    [["--strict", "--format"]],
    [["--biome"]],
  ])("rejects %j without running another check", (args) => {
    const result = lint(args);
    expect(result.status).toBe(1);
    expect(result.stdout).toBe("");
  });
});
