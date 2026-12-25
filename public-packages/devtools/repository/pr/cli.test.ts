import { spawnSync } from "node:child_process";
import { chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../../agents/skills/fixture.ts";

const head = "a".repeat(40);
const base = "b".repeat(40);
const diverged = "c".repeat(40);

function fixture(pr?: { base?: string; verify?: string }, staged = "docs/example.md") {
  const f = project();
  const names = ["check:secrets", "generate:catalogs", "test", "test:affected", "typecheck"];
  f.write(
    "package.json",
    JSON.stringify({ scripts: Object.fromEntries(names.map((name) => [name, "true"])) }),
  );
  f.write("repo-cli.json", JSON.stringify({ pr }));
  f.write("libraries/widgets/package.json", "{}");
  f.write("pnpm-workspace.yaml", "packages: [libraries/*]");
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
  'status '*) printf '%s' "$DIRTY" ;;
  'diff --cached '*) printf '${staged}\\0' ;;
  'rev-parse --verify --end-of-options HEAD^{commit}') echo "${head}" ;;
  'rev-parse --verify --end-of-options ${diverged}^{commit}') echo "${diverged}" ;;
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
printf 'pnpm %s\\n' "$2" >>args
printf 'base=%s head=%s\\n' "$TURBO_SCM_BASE" "$TURBO_SCM_HEAD" >>args
if [ "$2" = "$FAIL" ]; then exit 7; fi
`,
    ),
    0o755,
  );
  function run(args: string[], input = "", fail = "", dirty = "") {
    const result = spawnSync(
      process.execPath,
      [join(import.meta.dirname, "../../cli/index.ts"), ...args],
      {
        cwd: join(f.root, "bin"),
        encoding: "utf8",
        env: {
          DIRTY: dirty,
          FAIL: fail,
          NODE_COMPILE_CACHE: process.env.NODE_COMPILE_CACHE,
          NODE_ENV: "test",
          PATH: join(f.root, "bin"),
        },
        input,
      },
    );
    return { ...result, commands: readFileSync(calls, "utf8").trim().split("\n").filter(Boolean) };
  }
  return { cleanup: f.cleanup, run };
}

/** Leave out the read-only Git queries that select files. */
function steps(commands: string[]) {
  return commands.filter((command) => /^(pnpm|git (add|commit|push)) /.test(command));
}

describe("pull request commands", () => {
  it.each([
    ["pr", "prepare"],
    ["pr", "commit-push"],
    ["pr", "precommit"],
    ["pr", "prepush"],
  ])("shows help for %s %s before running any tools", (...command) => {
    const f = fixture();
    try {
      const result = f.run([...command, "--help"]);
      expect(result.status, result.stderr).toBe(0);
      expect(result.stdout).toContain("Usage:");
      expect(result.commands).toEqual([]);
    } finally {
      f.cleanup();
    }
  });

  it("runs any package.json script in order and narrows it to the staged change", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(["pr", "precommit", "check:secrets", "typecheck", "test"]);
    expect(result.status, result.stderr).toBe(0);
    expect(steps(result.commands)).toEqual([
      "pnpm check:secrets",
      "pnpm typecheck",
      "pnpm test:affected",
    ]);
    expect(result.commands).toContain(`base=${head} head=`);
  });

  it("skips the commit scripts when nothing is staged", ({ onTestFinished }) => {
    const f = fixture(undefined, "");
    onTestFinished(f.cleanup);
    const result = f.run(["pr", "precommit", "test"]);
    expect(result).toMatchObject({ status: 0, stdout: "Nothing staged\n" });
    expect(steps(result.commands)).toEqual([]);
  });

  it("compares a push with --base and passes the commits to Turbo", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(["pr", "prepush", "test", "typecheck", "--base", "main"]);
    expect(result.status, result.stderr).toBe(0);
    expect(steps(result.commands)).toEqual(["pnpm test:affected", "pnpm typecheck"]);
    expect(result.commands).toContain("git rev-parse --verify --end-of-options main^{commit}");
    expect(result.commands).toContain(`base=${base} head=${head}`);
  });

  it.each([
    ["pr", "precommit"],
    ["pr", "prepush"],
    ["pr", "prepare"],
  ])("rejects missing and unknown scripts in %s %s before running any", (...command) => {
    const f = fixture();
    try {
      expect(f.run(command).status).toBe(1);
      const result = f.run([...command, "test", "tset"]);
      expect(result.status).toBe(1);
      expect(result.stderr).toContain("Unknown package.json script: tset");
      expect(steps(result.commands)).toEqual([]);
    } finally {
      f.cleanup();
    }
  });

  it("stops at the first failed script and keeps its exit code", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(["pr", "prepush", "typecheck", "test"], "", "typecheck");
    expect(result.status).toBe(7);
    expect(steps(result.commands)).toEqual(["pnpm typecheck"]);
  });

  it("stops PR creation if preparation leaves uncommitted changes", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const args = ["pr", "prepare", "generate:catalogs"];
    expect(f.run([...args, "--require-clean"]).status).toBe(0);
    expect(f.run(args, "", "", " M file").status).toBe(0);
    const result = f.run([...args, "--require-clean"], "", "", " M file");
    expect(result.status).toBe(1);
    expect(result.stderr).toMatch(/commit/i);
  });

  it("rejects malformed commit requests before preparation", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    for (const args of [["anything"], ["all", " "], ["all", "one", "two"]]) {
      const result = f.run(["pr", "commit-push", ...args]);
      expect(result.status).toBe(1);
      expect(result.commands).toEqual([]);
    }
  });

  it("prepares only staged changes and treats a message as one argument", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(["pr", "commit-push", "staged", "docs: update the guide"]);
    expect(result.status, result.stderr).toBe(0);
    expect(steps(result.commands)).toEqual([
      "pnpm precommit",
      "pnpm verify:affected",
      "git commit -m docs: update the guide",
      "git push --set-upstream origin HEAD",
    ]);
  });

  it("uses the configured base and verification, and names the changed workspace", ({
    onTestFinished,
  }) => {
    const f = fixture(
      { base: "upstream/release/v2", verify: "test" },
      "libraries/widgets/src/index.ts",
    );
    onTestFinished(f.cleanup);
    const result = f.run(["pr", "commit-push", "all"]);
    expect(result.status, result.stderr).toBe(0);
    expect(steps(result.commands)).toEqual([
      "pnpm pr:prepare",
      "git add -A",
      "pnpm test",
      "git commit -m fix: widgets",
      "git push --set-upstream upstream HEAD",
    ]);
  });

  it("rejects a base without a remote before changing anything", ({ onTestFinished }) => {
    const f = fixture({ base: "main" });
    onTestFinished(f.cleanup);
    const result = f.run(["pr", "commit-push", "all"]);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("pr.base");
    expect(result.commands).toEqual([]);
  });

  it("does not verify or commit after failed preparation", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(["pr", "commit-push", "staged"], "", "precommit");
    expect(result.status).toBe(7);
    expect(steps(result.commands)).toEqual(["pnpm precommit"]);
  });

  it("prepares all changes before staging and stops on a failed check", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(["pr", "commit-push", "all"], "", "verify:affected");
    expect(result.status, result.stderr).toBe(7);
    expect(steps(result.commands)).toEqual([
      "pnpm pr:prepare",
      "git add -A",
      "pnpm verify:affected",
    ]);
  });

  it("reads pushed refs on stdin and honors dry-run", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(
      ["pr", "prepush", "test", "--hook", "origin", "--dry-run"],
      `refs/heads/topic ${head} refs/heads/topic ${base}\n`,
    );
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain(base);
    expect(result.stdout).toContain("pnpm test:affected");
    expect(steps(result.commands)).toEqual([]);
  });

  it("runs full checks when the pushed branch has diverged", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(
      ["pr", "prepush", "test", "--hook", "origin"],
      `refs/heads/one ${head} refs/heads/one ${diverged}\nrefs/heads/two ${head} refs/heads/two ${base}\n`,
    );
    expect(result.status, result.stderr).toBe(0);
    expect(steps(result.commands)).toEqual(["pnpm test"]);
    expect(result.commands).toContain("base= head=");
  });

  it("stops a push when a branch differs from HEAD", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run(
      ["pr", "prepush", "test", "--hook", "origin"],
      `refs/heads/topic ${base} refs/heads/topic ${head}\n`,
    );
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("checked-out");
    expect(steps(result.commands)).toEqual([]);
  });
});
