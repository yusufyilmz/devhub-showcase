import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { matchesGlob, resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { repoRoot } from "../shared/repository.ts";

describe("check entry points", () => {
  it("keeps every root check script connected to its command", () => {
    const scripts: Record<string, string> = JSON.parse(
      readFileSync(resolve(repoRoot, "package.json"), "utf8"),
    ).scripts;
    for (const [name, command] of Object.entries(scripts)) {
      expect(command, name).not.toMatch(/^node (?:--[^ ]+ )*public-packages\/devtools\//);
      const file = /\b(public-packages\/devtools\/[\w./-]+\.(?:ts|mjs))\b/.exec(command)?.[1];
      if (file) expect(existsSync(resolve(repoRoot, file)), name).toBe(true);
      const check = /^devtools (check-[\w-]+)/.exec(command)?.[1];
      if (check) expect(commands, name).toContain(check);
    }
    expect(scripts["generate:agents-md"]).toBe("devtools agents");
    expect(scripts["check:health"]).toBe("devtools health");
    expect(scripts.verify).toBe("devtools verify");
    for (const name of ["precommit", "prepush", "pr:prepare"]) {
      const [, , ...args] = scripts[name]?.replace("devtools pr ", "devtools ").split(" ") ?? [];
      expect(args.length, name).toBeGreaterThan(0);
      for (const script of args) expect(scripts, name).toHaveProperty([script]);
    }
  });
  it("declares the host tools launched indirectly by the check commands", () => {
    const { devDependencies } = JSON.parse(readFileSync(resolve(repoRoot, "package.json"), "utf8"));
    for (const name of [
      "depcheck",
      "dependency-cruiser",
      "jscpd",
      "knip",
      "markdownlint-cli2",
      "markdownlint-cli2-formatter-pretty",
    ]) {
      expect(devDependencies[name], name).toBeTruthy();
    }
  });

  const entries = readdirSync(import.meta.dirname, { recursive: true, withFileTypes: true }).filter(
    (entry) => entry.isFile() && /^check-[a-z0-9-]+\.ts$/.test(entry.name),
  );
  const commands = entries.map((entry) => entry.name.slice(0, -3));

  it("keeps all command entry points discoverable at the top level", () => {
    for (const entry of entries) expect(entry.parentPath, entry.name).toBe(import.meta.dirname);
    expect(commands).toContain("check-exports");
  });

  it.each(commands)("offers standalone help for %s without running the check", (name) => {
    const cli = resolve(import.meta.dirname, `${name}.ts`);
    const result = spawnSync(process.execPath, [cli, "--help"], { encoding: "utf8" });
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain("Usage:");
  });
});

describe("workspace verification scripts", () => {
  const manifest = JSON.parse(readFileSync(resolve(repoRoot, "package.json"), "utf8"));
  const { scripts } = manifest;
  const hook = readFileSync(resolve(repoRoot, ".husky/pre-commit"), "utf8");
  const turboConfig = JSON.parse(readFileSync(resolve(repoRoot, "turbo.json"), "utf8"));
  it("resolves daily commands and check aliases to root scripts", () => {
    const config = JSON.parse(readFileSync(resolve(repoRoot, "repo-cli.json"), "utf8"));
    const names = [...Object.keys(config.agents.commands), ...Object.values<string>(config.checks)];
    expect(names.filter((name) => !scripts[name])).toEqual([]);
  });

  it("runs skill validation and authoring tests exactly once in the static graph", () => {
    const cli = "devtools check-skills";
    expect(scripts).toMatchObject({
      "audit:skills": `${cli} --audit`,
      "check:skills": "turbo run '//#check:skills:tasks' --env-mode=loose",
      "check:skills:strict": `${cli} --audit --strict`,
      "check:skills:validate": cli,
      "fix:skills": `${cli} --fix`,
      "report:skills": `${cli} --audit --json`,
    });
    expect(scripts["test:agent-authoring"]).toContain("checks/check-skills.node-test.mjs");
    expect(turboConfig.tasks["//#check:skills:tasks"].dependsOn).toEqual([
      "//#check:skills:validate",
      "//#test:agent-authoring",
    ]);
    expect(turboConfig.tasks["//#check:repository:tasks"].dependsOn).toContain(
      "//#check:skills:tasks",
    );
  });

  it.each(["check", "check:precommit"])("previews the staged checks for %s", (script) => {
    const result = spawnSync("pnpm", ["--silent", script, "--list"], {
      cwd: repoRoot,
      encoding: "utf8",
    });
    expect(result.status, result.stderr).toBe(0);
    const checks = [
      "check:secrets",
      "check:staged:agents",
      "check:staged:catalogs",
      "check:staged:conventions",
      "check:staged:skills",
    ];
    if (script === "check") checks.push("check:staged:biome", "check:staged:markdown");
    const tasks = result.stdout
      .trim()
      .split("\n")
      .map((line) => line.split(" ")[0]);
    expect(tasks.sort()).toEqual(checks.sort());
  });

  it("runs each staged fixer once and keeps Markdown writes in order", () => {
    const rules = Object.entries<string[]>(manifest["lint-staged"]);
    const tools = (file: string) =>
      rules.flatMap(([pattern, commands]) =>
        matchesGlob(file, pattern) ? commands.map((command) => command.split(" ")[0]) : [],
      );
    for (const ext of [
      "js",
      "jsx",
      "ts",
      "tsx",
      "mjs",
      "cjs",
      "mts",
      "cts",
      "json",
      "jsonc",
      "yaml",
      "yml",
    ]) {
      expect(tools(`file.${ext}`)).toEqual(["biome"]);
    }
    expect(tools("guide.md")).toEqual(["biome", "markdownlint-cli2"]);
    expect(tools("guide.mdx")).toEqual(["markdownlint-cli2"]);
    expect(scripts["lint:staged"]).toContain("--concurrent false");
  });

  it("runs affected types and cached per-package tests by default, with all workspaces and builds in full mode", () => {
    const { tasks } = turboConfig;
    expect(scripts["check:verify"]).toContain("//#verify:types");
    expect(tasks["//#verify:tasks"].dependsOn).toEqual(["//#verify:tests"]);
    expect(tasks["//#verify:tests"].dependsOn).toEqual(["//#verify:types"]);
    expect(tasks["//#verify:types"].dependsOn).toEqual(["//#verify:checks"]);
    expect(scripts["verify:types"]).toBe("pnpm typecheck:affected");
    expect(scripts["verify:tests"]).toBe("pnpm test");
    expect(scripts["typecheck:affected"]).toBe(
      "tsc --noEmit && turbo run typecheck --affected --only",
    );
    // expect(scripts["test:affected"]).toBe("turbo run test --affected --concurrency=2");
    expect(tasks["//#verify:full:tasks"].dependsOn).toEqual(["//#verify:builds"]);
    expect(tasks["//#verify:builds"].dependsOn).toEqual(["//#verify:full:tests"]);
    expect(tasks["//#verify:full:tests"].dependsOn).toEqual(["//#verify:full:types"]);
    expect(tasks["//#verify:full:types"].dependsOn).toEqual(["//#verify:checks"]);
    expect(tasks["//#verify:checks"].dependsOn).toEqual(
      expect.arrayContaining(["//#check:static", "//#check:security", "//#check:secrets"]),
    );
    expect(turboConfig.global.ui).toBe("tui");
    expect(turboConfig.tasks["//#check:security"].cache).toBe(false);
    expect(turboConfig.tasks["//#check:secrets"].cache).toBe(false);
    expect(scripts["build:verify"]).toBe("turbo run build storybook-app#build-storybook");
    expect(scripts["verify:full"]).toBe("devtools verify --full");
    expect(scripts["verify:full:types"]).toBe("devtools check-types");
    expect(scripts["verify:full:tests"]).toBe("vitest run");
    expect(scripts["verify:builds"]).toBe("devtools check-build --storybook");
    expect(scripts["verify:affected"]).toBe(
      "pnpm check:quick && pnpm typecheck:affected && pnpm test:affected",
    );
    expect(scripts.postbuild).toBeUndefined();
  });

  it("prepares before verification while keeping install and verification read-only for sources", () => {
    expect(scripts.prepare).toBe("husky");
    expect(scripts.check).toBe("devtools check");
    expect(scripts["check:project"]).toBe(
      "turbo run '//#check:static' --env-mode=loose && pnpm check:types",
    );
    expect(scripts.check).not.toContain("pnpm format &&");
    expect(scripts["pr:new"]).toContain(
      "pnpm pr:prepare --require-clean && pnpm verify:full && pnpm pr:push",
    );
    // Staged fixes come first so that every later check, and the secret scan, reads the final content.
    expect(scripts.precommit).toBe("devtools precommit lint:staged check:precommit");
    expect(hook.trim()).toBe("pnpm precommit");
  });

  it("only schedules uncached staged tasks without the static graph", () => {
    for (const name of ["biome", "markdown", "skills", "catalogs", "conventions", "agents"]) {
      const task = `check:staged:${name}`;
      expect(scripts[task]).toBe(`${scripts.check} ${name}`);
      expect(turboConfig.tasks[`//#${task}`]).toEqual({ cache: false });
    }
  });

  it("keeps configured Turbo checks connected to root commands", () => {
    for (const [id, task] of Object.entries<{ dependsOn?: string[] }>(turboConfig.tasks)) {
      if (!id.startsWith("//#")) continue;
      if (!task.dependsOn?.length) expect(scripts[id.slice(3)], id).toBeTruthy();
      for (const dependency of task.dependsOn ?? []) {
        if (dependency.startsWith("//#")) expect(turboConfig.tasks[dependency], id).toBeDefined();
      }
    }
  });
});
