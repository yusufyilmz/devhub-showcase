import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { project } from "../checks/skills/fixture.ts";

function fixture() {
  const f = project();
  // Never inherit a hook's Git index or working tree into a fixture.
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (key.startsWith("GIT_")) delete env[key];
  }
  const git = (...args: string[]) =>
    execFileSync("git", args, { cwd: f.root, encoding: "utf8", env });
  git("init", "--quiet");
  git("config", "core.hooksPath", "/dev/null");
  f.write(
    "package.json",
    JSON.stringify({
      scripts: { "check:skills": "node check.js", "check:skills:validate": "node validate.js" },
    }),
  );
  const file = f.entry("alpha", "[Guide](/guide%20one.md#working)\nRun `node tools/check.mjs`.");
  f.write("guide one.md", "# Working");
  f.write("tools/check.mjs", "throw Error()");
  f.entry("beta");
  f.write(".gitignore", "bin/\ncalls\n");
  const calls = path.join(f.root, "calls");
  const shim = f.write(
    "bin/pnpm",
    '#!/bin/sh\necho "$1" >> calls\nif [ "$1" = check:skills ]; then exit "$GATE_STATUS"; fi\n',
  );
  fs.chmodSync(shim, 0o755);
  git("add", ".");
  const tree = git("write-tree").trim();
  const commit = git(
    "-c",
    "user.name=Test",
    "-c",
    "user.email=test@example.com",
    "commit-tree",
    tree,
    "-m",
    "fixture",
  ).trim();
  git("update-ref", "HEAD", commit);
  git("update-ref", "refs/remotes/origin/main", commit);
  const run = (args: string[], status = 0) => {
    fs.rmSync(calls, { force: true });
    const result = spawnSync(
      process.execPath,
      [fileURLToPath(new URL("./pr.ts", import.meta.url)), "prepare", ...args],
      {
        cwd: f.root,
        encoding: "utf8",
        env: {
          ...env,
          GATE_STATUS: String(status),
          PATH: path.dirname(shim) + path.delimiter + process.env.PATH,
        },
      },
    );
    const commands = fs.existsSync(calls) ? fs.readFileSync(calls, "utf8").trim().split("\n") : [];
    return { commands, output: result.stdout + result.stderr, status: result.status };
  };
  return { ...f, file, git, run };
}

describe("skill validation during preparation in a disposable Git repository", () => {
  it("uses the index in both directions, including on partial commits", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    for (const stagedBad of [true, false]) {
      const stage = stagedBad
        ? "Invalid"
        : "---\nname: alpha\ndescription: Check updated guide.\n---";
      fs.writeFileSync(f.file, stage);
      f.git("add", f.file);
      fs.writeFileSync(f.file, stagedBad ? "---\nname: alpha\ndescription: Valid\n---" : "Invalid");
      const before = f.git("write-tree");
      const content = fs.readFileSync(f.file);
      const result = f.run(["--staged"]);
      expect(result.status, result.output).toBe(stagedBad ? 1 : 0);
      expect(result.commands.filter((c) => c === "lint:staged")).toHaveLength(1);
      expect(result.commands).not.toContain("check:skills");
      expect(f.git("write-tree")).toBe(before);
      expect(fs.readFileSync(f.file)).toEqual(content);
    }
  });
  it.for(["guide one.md", "tools/check.mjs", ".agents/skills/alpha/SKILL.md"])(
    "checks renames and inbound references for %s",
    (name, { onTestFinished }) => {
      const f = fixture();
      onTestFinished(f.cleanup);
      f.git("mv", name, "moved");
      if (name.includes("SKILL.md")) {
        f.write(".agents/skills/alpha/README.md", "# still present");
        f.git("add", ".");
      }
      const result = f.run(["--staged"]);
      expect(result.status, result.output).toBe(1);
      expect(result.output).toContain("alpha/SKILL.md");
    },
  );
  it("checks new owners against existing declarations", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.entry("gamma", "", "name: alpha\ndescription: Duplicate trigger.");
    f.git("add", ".");
    const result = f.run(["--staged"]);
    expect(result.status).toBe(1);
    expect(result.output).toContain("duplicate");
  });
  it("uses the staged policy even with a different working version", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.write("repo-cli.json", JSON.stringify({ skills: { requiredAliases: [".claude/skills"] } }));
    f.git("add", ".");
    f.write("repo-cli.json", "{}");
    const result = f.run(["--staged"]);
    expect(result.status).toBe(1);
    expect(result.output).toContain(".claude/skills");
  });
  it("runs the standalone gate once when relevant and propagates failures", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.write("random change.ts", "export {}");
    expect(f.run([]).commands).not.toContain("check:skills");
    f.write("tools/dev-tools/checks/skills/new.ts", "export {}");
    const result = f.run([], 1);
    expect(result.commands.filter((cmd) => cmd === "check:skills")).toHaveLength(1);
    expect(result.status).toBe(1);
  });
  it("defers the gate to verify in pr:new", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.write("tools/dev-tools/checks/skills/new.ts", "export {}");
    expect(f.run(["--require-clean"]).commands).not.toContain("check:skills");
  });
  it("requires full validation without a comparison base", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.git("update-ref", "-d", "refs/remotes/origin/main");
    expect(f.run([]).commands).toContain("check:skills");
  });
});
