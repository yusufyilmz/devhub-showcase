import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, existsSync, readFileSync, rmSync } from "node:fs";
import { delimiter, join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../../agents/skills/fixture.ts";

const lint = ["check-lint.ts", "--affected"];
const docs = ["check-docs.ts", "lint", "--affected"];

function fixture() {
  const f = project();
  // Never inherit a hook's Git index or working tree into a fixture.
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (/^(GIT|TURBO)_/.test(key)) delete env[key];
  }
  const git = (...args: string[]) =>
    execFileSync("git", args, { cwd: f.root, encoding: "utf8", env });
  const commit = () => {
    git("add", "--all");
    const identity = ["-c", "user.name=Test", "-c", "user.email=test@example.com"];
    git(...identity, "commit", "--quiet", "--no-verify", "-m", "fixture");
  };
  git("init", "--quiet");
  git("config", "core.hooksPath", "/dev/null");
  f.write("package.json", "{}");
  f.write(".gitignore", "bin/\ncalls\n");
  f.write("repo-cli.json", JSON.stringify({ catalogOutputs: { "@mystudio/ui": "UI-CATALOG.md" } }));
  f.write("src/old.ts", "");
  f.write("docs/guide.md", "[Target](target.md)");
  f.write("docs/target.md", "# Target");
  commit();
  git("update-ref", "refs/remotes/origin/main", "HEAD");
  chmodSync(f.write("bin/pnpm", '#!/bin/sh\necho "$*" >> calls\n'), 0o755);

  const run = ([file = "", ...args]: string[], extra = {}) => {
    const calls = join(f.root, "calls");
    rmSync(calls, { force: true });
    const result = spawnSync(
      process.execPath,
      [join(import.meta.dirname, "../../checks", file), ...args],
      {
        cwd: f.root,
        encoding: "utf8",
        env: { ...env, PATH: join(f.root, "bin") + delimiter + process.env.PATH, ...extra },
      },
    );
    return {
      calls: existsSync(calls) ? readFileSync(calls, "utf8").trim() : "",
      output: result.stdout + result.stderr,
      status: result.status,
    };
  };
  return { ...f, commit, git, run };
}

describe("checks for changed files", () => {
  it("lints committed, pending and new files, and skips removed ones", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.write("src/committed.ts", "");
    f.git("rm", "-q", "src/old.ts");
    f.commit();
    f.write("src/new file.ts", "");
    const result = f.run(lint);
    expect(result.status, result.output).toBe(0);
    expect(result.calls).toBe(
      "exec biome check --files-ignore-unknown=true --no-errors-on-unmatched ./src/committed.ts ./src/new file.ts",
    );
  });

  it("compares with TURBO_SCM_BASE when a runner sets it", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.write("src/first.ts", "");
    f.commit();
    f.write("src/second.ts", "");
    f.commit();
    const { calls } = f.run(lint, { TURBO_SCM_BASE: "HEAD~1" });
    expect(calls).toContain("./src/second.ts");
    expect(calls).not.toContain("first");
    const explicit = f.run([...lint, "--base", "HEAD~2"], { TURBO_SCM_BASE: "HEAD~1" });
    expect(explicit.calls).toContain("./src/first.ts");
    expect(explicit.calls).not.toContain("--base");
  });

  it("formats changes without lint fixes and leaves catalogs to their generator", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.write("UI-CATALOG.md", "");
    f.write("src/new.ts", "");
    const { calls } = f.run([...lint, "--write"]);
    expect(calls).toContain("--write --linter-enabled=false ./src/new.ts");
    expect(calls).not.toContain("CATALOG");
  });

  it("checks everything without a base but only formats local changes", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.git("update-ref", "-d", "refs/remotes/origin/main");
    f.write("src/new.ts", "");
    expect(f.run(lint).calls).toBe("run lint");
    expect(f.run([...lint, "--write"]).calls).toMatch(/--linter-enabled=false \.\/src\/new\.ts$/);
    expect(f.run(docs).calls).toContain("**/*.{md,mdx}");
  });

  it("lints changed Markdown by literal path, and all of it when the rules change", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    expect(f.run(docs)).toMatchObject({ calls: "", status: 0 });
    f.write("docs/example [v1].mdx", "# Draft");
    expect(f.run(docs).calls).toMatch(/--no-globs :docs\/example \[v1\]\.mdx$/);
    f.write(".markdownlint-cli2.jsonc", "{}");
    expect(f.run(docs).calls).toContain("**/*.{md,mdx}");
  });

  it("finds broken links in an unchanged guide after its target is removed", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const links = ["check-links.ts", "--no-external", "--affected"];
    expect(f.run(links)).toMatchObject({
      output: expect.stringContaining("No guides"),
      status: 0,
    });
    f.git("rm", "-q", "docs/target.md");
    const result = f.run(links);
    expect(result.status).toBe(1);
    expect(result.output).toContain("target.md");
  });
});
