import { spawnSync } from "node:child_process";
import { chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../checks/skills/fixture.ts";

const head = "a".repeat(40);
const base = "b".repeat(40);

function fixture() {
  const f = project();
  f.write("package.json", "{}");
  f.write(".git/HEAD", head);
  const calls = f.write("args", "");
  // Only the two stubs are on PATH. Never use the caller's git, pnpm or index.
  chmodSync(
    f.write(
      "bin/git",
      `#!/bin/sh
printf 'git %s\\n' "$*" >>args
case "$*" in
  'commit '*) [ "$#" -eq 3 ] || exit 9 ;;
  'diff --cached '*) printf 'docs/example.md\\0' ;;
  'rev-parse HEAD') echo "${head}" ;;
  'rev-parse --verify '*|'merge-base '*) echo "${base}" ;;
esac
`,
    ),
    0o755,
  );
  chmodSync(
    f.write(
      "bin/pnpm",
      `#!/bin/sh
printf 'pnpm %s\\n' "$*" >>args
if [ "$1" = "$FAIL" ]; then exit 7; fi
`,
    ),
    0o755,
  );
  function run(args: string[], input = "", fail = "") {
    const result = spawnSync(
      process.execPath,
      [join(import.meta.dirname, "../cli.ts"), "pr", ...args],
      {
        cwd: join(f.root, "bin"),
        encoding: "utf8",
        env: { FAIL: fail, NODE_ENV: "test", PATH: join(f.root, "bin") },
        input,
      },
    );
    return { ...result, commands: readFileSync(calls, "utf8").trim().split("\n").filter(Boolean) };
  }
  return { cleanup: f.cleanup, run };
}

describe("dev-tools pr", () => {
  it.each(["prepare", "commit-push", "prepush"])(
    "shows %s help before running any tools",
    (command) => {
      const f = fixture();
      try {
        const result = f.run([command, "--help"]);
        expect(result.status, result.stderr).toBe(0);
        expect(result.stdout).toContain("Usage:");
        expect(result.commands).toEqual([]);
      } finally {
        f.cleanup();
      }
    },
  );

  it("rejects conflicting preparation options before touching the index", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(["prepare", "--staged", "--require-clean"]);
    expect(result.status).toBe(1);
    expect(result.stderr).toMatch(/--staged/);
    expect(result.commands).toEqual([]);
  });

  it("rejects malformed commit requests before preparation", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    for (const args of [["anything"], ["all", " "], ["all", "one", "two"]]) {
      const result = f.run(["commit-push", ...args]);
      expect(result.status).toBe(1);
      expect(result.commands).toEqual([]);
    }
  });

  it("prepares only staged changes and treats a message as one argument", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(["commit-push", "staged", "docs: update the guide"]);
    expect(result.status, result.stderr).toBe(0);
    expect(result.commands).toEqual([
      expect.stringMatching(/^git diff --cached /),
      "pnpm pr:prepare --staged",
      "pnpm verify:affected",
      "git commit -m docs: update the guide",
      "pnpm pr:push",
    ]);
  });

  it("prepares all changes before staging and stops on a failed check", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(["commit-push", "all"], "", "verify:affected");
    expect(result.status, result.stderr).toBe(7);
    expect(result.commands).toEqual([
      "pnpm pr:prepare",
      "git add -A",
      expect.stringMatching(/^git diff --cached /),
      "pnpm verify:affected",
    ]);
  });

  it("reads pushed refs on stdin and honors dry-run", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(
      ["prepush", "--hook", "origin", "--dry-run"],
      `refs/heads/topic ${head} refs/heads/topic ${base}\n`,
    );
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain(`--since=${base}`);
    expect(result.commands.every((command) => command.startsWith("git "))).toBe(true);
  });

  it("stops a push when a branch differs from HEAD", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(
      ["prepush", "--hook", "origin"],
      `refs/heads/topic ${base} refs/heads/topic ${head}\n`,
    );
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("checked-out");
    expect(result.commands.every((command) => command.startsWith("git "))).toBe(true);
  });
});
