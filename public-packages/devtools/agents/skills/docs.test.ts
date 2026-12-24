import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { repoRoot } from "../../shared/repository/repository.ts";
import { project } from "./fixture.ts";

const check = "../../checks/check-skills.ts";

function fixture() {
  const f = project();
  f.entry();
  const run = (...args: string[]) => {
    const result = f.run(check, ...args);
    return { output: result.stdout + result.stderr, status: result.status };
  };
  return { ...f, run };
}

function withTools() {
  const f = fixture();
  fs.symlinkSync(join(repoRoot, "node_modules"), join(f.root, "node_modules"));
  f.write("biome.json", JSON.stringify({ markdown: { formatter: { enabled: true } } }));
  return f;
}

describe("documents agents read", () => {
  it.for([
    "AGENTS.md",
    "apps/web/CLAUDE.md",
    "docs/guide.md",
    "packages/lib/README.md",
    "DESIGN.md",
    ".agents/agents/reviewer.md",
  ])("checks links in %s", (file, { onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.write(file, "# Title\n\n[gone](./gone.md)\n");
    const result = f.run();
    expect(result.status, result.output).toBe(1);
    expect(result.output).toContain(`${file}:3`);
  });

  it("skips plans, dependencies, worktrees and unrelated Markdown", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    for (const file of [
      ".agents/plans/old.md",
      "node_modules/pkg/README.md",
      ".claude/worktrees/a/AGENTS.md",
      "packages/lib/notes.md",
    ])
      f.write(file, "[gone](./gone.md)");
    const result = f.run();
    expect(result.status, result.output).toBe(0);
  });

  it("applies instruction rules to instruction files only", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.write("docs/guide.md", "TODO later. Run `node tools/gone.mjs`.");
    expect(f.run().status).toBe(0);
    f.write("apps/web/AGENTS.md", "Run `node tools/gone.mjs`.");
    const result = f.run();
    expect(result.status, result.output).toBe(1);
    expect(result.output).toContain("apps/web/AGENTS.md:1 [error resource]");
  });

  it("checks only affected documents, including guides that link to a removed file", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const env = Object.fromEntries(
      Object.entries(process.env).filter(([key]) => !/^(GIT|TURBO)_/.test(key)),
    );
    const git = (...args: string[]) =>
      execFileSync("git", args, { cwd: f.root, encoding: "utf8", env });
    git("init", "--quiet", "--initial-branch=main");
    git("config", "core.hooksPath", "/dev/null");
    f.write("docs/untouched.md", "[already broken](./never.md)");
    f.write("docs/guide.md", "[Target](./target.md)");
    f.write("docs/target.md", "# Target");
    git("add", ".");
    git("-c", "user.name=T", "-c", "user.email=t@example.com", "commit", "--quiet", "-m", "base");
    expect(f.run("--affected", "--base", "main").output).toContain("No skill or doc changes");
    fs.rmSync(join(f.root, "docs/target.md"));
    const result = f.run("--affected", "--base", "main");
    expect(result.status, result.output).toBe(1);
    expect(result.output).toContain("docs/guide.md");
    expect(result.output).not.toContain("untouched");
  });

  it("requests external links only with --external", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    f.write("docs/guide.md", "[down](http://127.0.0.1:1/)");
    expect(f.run().status).toBe(0);
    const result = f.run("--external");
    expect(result.status, result.output).toBe(1);
    expect(result.output).toContain("external-link");
  });
});

describe("Markdown tools", () => {
  it("says which checks it skipped when a project has no formatter or linter", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.cleanup);
    const result = f.run();
    expect(result.status, result.output).toBe(0);
    expect(result.output).toContain("biome is not installed");
    expect(result.output).toContain("markdownlint-cli2 is not installed");
  });

  it("reports format and lint problems, previews them and repairs them", ({ onTestFinished }) => {
    const f = withTools();
    onTestFinished(f.cleanup);
    const original = "# Title\n## Next\n* item\n";
    const file = f.write("docs/guide.md", original);
    const before = f.run();
    expect(before.status, before.output).toBe(1);
    expect(before.output).toContain("docs/guide.md:1 [error format]");
    expect(before.output).toContain("[error MD022]");
    const preview = f.run("--fix", "--dry-run");
    expect(preview.output).toContain("Would format docs/guide.md (Markdown)");
    expect(fs.readFileSync(file, "utf8")).toBe(original);
    const fixed = f.run("--fix");
    expect(fixed.status, fixed.output).toBe(0);
    expect(fs.readFileSync(file, "utf8")).toBe("# Title\n\n## Next\n\n- item\n");
  });
});

describe("pnpm filter commands", () => {
  function workspace() {
    const f = fixture();
    const manifest = (name: string, scripts: Record<string, string>) =>
      JSON.stringify({ name, scripts });
    f.write("pnpm-workspace.yaml", "packages:\n  - apps/*\n");
    f.write("package.json", manifest("acme", { build: "true" }));
    f.write("apps/web/package.json", manifest("web", { "build:e2e": "true", test: "true" }));
    return f;
  }

  it.for([
    ["pnpm --filter gone test", "No workspace package is named gone."],
    ["pnpm --filter web missing:script", "web has no missing:script script."],
    ["pnpm --filter acme build", "--filter acme selects the repository root."],
  ] as const)("rejects %s", ([command, message], { onTestFinished }) => {
    const f = workspace();
    onTestFinished(f.cleanup);
    f.write("docs/guide.md", `Run \`${command}\`.`);
    const result = f.run();
    expect(result.status, result.output).toBe(1);
    expect(result.output).toContain(`docs/guide.md:1 [error filter] ${message}`);
  });

  it("checks skills as well as documents", ({ onTestFinished }) => {
    const f = workspace();
    onTestFinished(f.cleanup);
    f.entry("example", "```sh\npnpm --filter gone test\n```\n");
    expect(f.run().output).toContain("[error filter]");
  });

  it("accepts real scripts, pnpm commands, patterns, placeholders and dated records", ({
    onTestFinished,
  }) => {
    const f = workspace();
    onTestFinished(f.cleanup);
    f.write(
      "docs/guide.md",
      [
        "Run `pnpm --filter web test`, `pnpm --silent --filter=web run build:e2e` and",
        "`pnpm --filter web exec playwright test`, `pnpm --filter web add react`.",
        "Also `pnpm --filter './apps/*' lint`, `pnpm --filter web... build` and `pnpm --filter <name> dev`.",
      ].join("\n"),
    );
    f.write("docs/evidence/old.md", "Ran `pnpm --filter gone test`.");
    const result = f.run();
    expect(result.status, result.output).toBe(0);
  });
});
