import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, readFileSync } from "node:fs";
import { delimiter, join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { project } from "../agents/skills/fixture.ts";

const precommit = fileURLToPath(new URL("../repository/pr/precommit.ts", import.meta.url));

function fixture() {
  const f = project();
  const env = { ...process.env };
  for (const key of Object.keys(env)) if (/^(GIT|TURBO)_/.test(key)) delete env[key];
  const git = (...args: string[]) =>
    execFileSync("git", args, { cwd: f.root, encoding: "utf8", env });
  git("init", "--quiet");
  f.write(
    "package.json",
    JSON.stringify({
      "lint-staged": {
        "*.{ts,md}": ["biome check --write --no-errors-on-unmatched"],
        "*.mdx": ["markdownlint-cli2 --fix --no-globs"],
      },
      scripts: {
        agents: "example",
        "check:conventions:errors": "example",
        "check:precommit": "example",
        "check:secrets": "example",
        "generate:catalogs": "example",
        "lint:staged": "example",
      },
    }),
  );
  f.write(
    "repo-cli.json",
    JSON.stringify({
      sourceFolders: { "tools/kit": ["checks"] },
      staged: { skipAgents: ["src/**/*.ts"], skipCatalogs: ["src/**/*.ts"] },
    }),
  );
  f.write(".gitignore", "bin/\n");
  f.entry("example");
  f.write("catalog.guide.md", "# Initial\n");
  git("add", ".");
  const commit = git(
    "-c",
    "user.name=Test",
    "-c",
    "user.email=test@example.com",
    "commit-tree",
    git("write-tree").trim(),
    "-m",
    "fixture",
  );
  git("update-ref", "HEAD", commit.trim());

  const bin = (name: string, script: string) =>
    chmodSync(f.write(`bin/${name}`, `#!/bin/sh\nset -e\n${script}`), 0o755);
  bin(
    "turbo",
    `echo "$@"
group="$2"
set -- '//#check:staged:agents' '//#check:staged:catalogs' '//#check:staged:conventions' '//#check:staged:skills' '//#check:secrets'
if test "$group" = "//#check:tasks"; then
  set -- "$@" '//#check:staged:biome' '//#check:staged:markdown'
fi
for job in "$@"; do
  case "$job" in
    '//#check:secrets') pnpm check:secrets ;;
    '//#check:staged:'*) node "$ENTRY" "$(echo "$job" | cut -d: -f3)" ;;
  esac
done`,
  );
  bin(
    "pnpm",
    `if test "$1" = run; then shift; fi
echo "$1"
case "$1" in
  check:precommit) node "$ENTRY" --precommit ;;
  check:secrets) if git grep --cached -q FAKE_TOKEN; then exit 1; fi ;;
  check:catalogs) exit "$CATALOG_STATUS" ;;
  check:conventions:errors) test ! -d "$3/packages/pages/src/helpers" ;;
esac`,
  );
  bin(
    "biome",
    `echo "biome $*"
for arg in "$@"; do
  if test -f "$arg" && grep -q INVALID "$arg"; then exit 1; fi
done`,
  );
  bin("markdownlint-cli2", 'echo "markdown $*"');
  const entry = fileURLToPath(new URL("./check-staged.ts", import.meta.url));
  const run = (args: string[] = [], extra = {}, file = entry) => {
    const result = spawnSync(process.execPath, [file, ...args], {
      cwd: f.root,
      encoding: "utf8",
      env: {
        ...env,
        CATALOG_STATUS: "0",
        ENTRY: entry,
        PATH: join(f.root, "bin") + delimiter + env.PATH,
        ...extra,
      },
    });
    return { output: result.stdout + result.stderr, status: result.status };
  };
  return { ...f, git, run };
}

describe("staged checks", () => {
  it("skips an empty index even with an untracked file", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.write("untracked.ts", "INVALID");
    expect(f.run()).toMatchObject({ output: expect.stringContaining("Nothing staged"), status: 0 });
  });

  it("rejects an unknown task even when nothing is staged", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    expect(f.run(["../package"]).status).toBe(1);
  });

  it("accepts an explicit snapshot for a child task", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.git("add", f.write("src/example.ts", "valid"));
    f.write("src/example.ts", "INVALID");
    const result = f.run(["biome", "--staged-root", f.root], { STAGED_CHECK_ROOT: "ignored" });
    expect(result.output).toContain("biome check");
    expect(result.status).toBe(1);
  });

  it("checks only staged content and preserves partial files in both directions", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    for (const bad of [false, true]) {
      const file = f.write("src/two words.ts", bad ? "INVALID" : "valid");
      f.git("add", file);
      const before = f.git("write-tree");
      f.write("src/two words.ts", bad ? "valid" : "INVALID");
      const result = f.run();
      expect(result.status, result.output).toBe(bad ? 1 : 0);
      expect(result.output).toContain("biome check");
      expect(result.output).not.toMatch(/--write|catalogs|:agents|markdown/);
      expect(f.git("write-tree")).toBe(before);
      expect(readFileSync(file, "utf8")).toBe(bad ? "valid" : "INVALID");
    }
  });

  it("checks source folders in the staged snapshot", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.git("add", f.write("packages/pages/src/editor/page.ts", "valid"));
    f.write("packages/pages/src/helpers/text.ts", "valid");
    const unstaged = f.run(["conventions"]);
    expect(unstaged.status, unstaged.output).toBe(0);
    expect(unstaged.output).toContain("check:conventions:errors");
    f.git("add", ".");
    expect(f.run(["conventions"]).status).toBe(1);
  });

  it("checks conventions for a source root that has no src folder", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.git("add", f.write("tools/kit/checks/example.ts", "valid"));
    expect(f.run(["conventions"]).output).toContain("check:conventions:errors");
  });

  it("keeps literal Markdown paths and verifies deleted generator inputs", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.git("rm", "-q", "catalog.guide.md");
    f.write("[draft].mdx", "# Text");
    f.git("add", ".");
    const result = f.run();
    expect(result.status, result.output).toBe(0);
    expect(result.output).toContain("//#check:tasks");
    expect(result.output).toMatch(
      /markdown --config .*\.markdownlint-cli2\.jsonc --no-globs :\[draft\]\.mdx/,
    );
    expect(result.output).not.toMatch(/--fix|biome check/);
    expect(result.output).toContain("check:agents");
    expect(f.run([], { CATALOG_STATUS: "1" }).status).toBe(1);
  });

  it("fails closed on a missing tool and rejects a staged secret after one round of fixes", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.write("src/example.ts", "FAKE_TOKEN");
    f.git("add", ".");
    expect(f.run([], { PATH: f.root }).status).toBe(1);
    expect(f.run().status).toBe(1);
    const result = f.run(["lint:staged", "check:precommit"], {}, precommit);
    expect(result.status).toBe(1);
    expect(result.output.match(/^lint:staged$/gm)).toHaveLength(1);
    expect(result.output).toMatch(/lint:staged[\s\S]*check:secrets/);
    expect(result.output).not.toMatch(/catalogs|agents|biome check|markdown --/);
  });
});
