import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const cli = join(import.meta.dirname, "../cli.ts");

describe("Figma commands", () => {
  it("routes the legacy alias to the same diff command", () => {
    const help = (...args: string[]) =>
      spawnSync(process.execPath, [cli, ...args, "--help"], { encoding: "utf8" });
    const diff = help("figma", "diff");
    const alias = help("figma-diff");
    expect(diff.status, diff.stderr).toBe(0);
    expect(alias.status, alias.stderr).toBe(0);
    expect(diff.stdout).toContain("Usage: figma diff");
    expect(alias.stdout).toBe(diff.stdout);
  });

  it.each([
    ["check", ["publish", "--dry-run"], ["--file", "Button.figma.ts"]],
    ["parse", ["parse"], ["--outFile", "my file.json"]],
    ["preview", ["preview"], ["Activity.figma.batch.json", "--all", "Has icon"]],
    ["publish", ["publish"], ["--file", "Button.figma.ts"]],
  ] as const)("forwards %s arguments and exit status to the local CLI", (name, action, args) => {
    const dir = mkdtempSync(join(tmpdir(), "figma-commands-"));
    try {
      // Only the stub is on PATH. The test cannot run a real publish.
      writeFileSync(join(dir, "pnpm"), '#!/bin/sh\nprintf "%s\\n" "$@"\nexit 17\n', {
        mode: 0o755,
      });
      const result = spawnSync(process.execPath, [cli, "figma", name, ...args], {
        cwd: dir,
        encoding: "utf8",
        env: { NODE_ENV: "test", PATH: dir },
      });
      expect(result.status, result.stderr).toBe(17);
      expect(result.stdout.trim().split("\n")).toEqual([
        "exec",
        "figma",
        "connect",
        ...action,
        "--config",
        "figma.config.json",
        "--skip-update-check",
        "--exit-on-unreadable-files",
        ...args,
      ]);
    } finally {
      rmSync(dir, { force: true, recursive: true });
    }
  });
});
