import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { repoRoot } from "../shared/repository.ts";

describe("check entry points", () => {
  it("keeps every root check script connected to its command", () => {
    const scripts: Record<string, string> = JSON.parse(
      readFileSync(resolve(repoRoot, "package.json"), "utf8"),
    ).scripts;
    for (const [name, command] of Object.entries(scripts)) {
      expect(command, name).not.toMatch(/^node (?:--[^ ]+ )*tools\/dev-tools\//);
      const file = /\b(tools\/dev-tools\/[\w./-]+\.(?:ts|mjs))\b/.exec(command)?.[1];
      if (file) expect(existsSync(resolve(repoRoot, file)), name).toBe(true);
      const folder = /^dev-tools check-([\w-]+)/.exec(command)?.[1];
      if (folder) expect(directories, name).toContain(folder);
    }
    expect(scripts.health).toBe("dev-tools health");
    expect(scripts.verify).toBe("dev-tools verify");
    expect(scripts.prepush).toBe("dev-tools pr prepush");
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

  const directories = readdirSync(import.meta.dirname, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  it.each(directories)("offers standalone help for %s without running the check", (name) => {
    const cli = resolve(import.meta.dirname, name, "cli.ts");
    const result = spawnSync(process.execPath, [cli, "--help"], { encoding: "utf8" });
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain("Usage:");
  });
});

describe("workspace verification scripts", () => {
  const scripts = JSON.parse(readFileSync(resolve(repoRoot, "package.json"), "utf8")).scripts;
  const hook = readFileSync(resolve(repoRoot, ".husky/pre-commit"), "utf8");
  const turboConfig = JSON.parse(readFileSync(resolve(repoRoot, "turbo.json"), "utf8"));
  it("runs skill validation and authoring tests exactly once in the static graph", () => {
    const cli = "dev-tools check-skills";
    expect(scripts).toMatchObject({
      "audit:skills": `${cli} --audit`,
      "check:skills": "turbo run '//#check:skills:tasks' --env-mode=loose",
      "check:skills:strict": `${cli} --audit --strict`,
      "check:skills:validate": cli,
      "fix:skills": `${cli} --fix`,
      "report:skills": `${cli} --audit --json`,
    });
    expect(scripts["test:agent-authoring"]).toContain("checks/skills/cli.node-test.mjs");
    expect(turboConfig.tasks["//#check:skills:tasks"].dependsOn).toEqual([
      "//#check:skills:validate",
      "//#test:agent-authoring",
    ]);
    expect(turboConfig.tasks["//#check:repository:tasks"].dependsOn).toContain(
      "//#check:skills:tasks",
    );
  });

  it("keeps the quality, test and build steps wired to the repository", () => {
    for (const script of ["check:verify", "test", "build:verify"]) {
      expect(scripts[script]).toBeDefined();
    }
    const { tasks } = turboConfig;
    expect(scripts["check:verify"]).toContain("//#verify:types");
    expect(tasks["//#verify:tasks"].dependsOn).toContain("//#verify:builds");
    expect(tasks["//#verify:builds"].dependsOn).toContain("//#verify:tests");
    expect(tasks["//#verify:tests"].dependsOn).toContain("//#verify:types");
    expect(tasks["//#verify:types"].dependsOn).toEqual(
      expect.arrayContaining(["//#check:static", "//#check:security", "//#check:secrets"]),
    );
    expect(turboConfig.global.ui).toBe("tui");
    expect(turboConfig.tasks["//#check:security"].cache).toBe(false);
    expect(turboConfig.tasks["//#check:secrets"].cache).toBe(false);
    expect(scripts["build:verify"]).toBe("turbo run build storybook-app#build-storybook");
    expect(scripts["verify:full"]).toBe("pnpm verify && pnpm audit:quality");
    expect(scripts["verify:affected"]).toBe(
      "pnpm check:quick && pnpm typecheck:affected && pnpm test:affected",
    );
    expect(scripts.postbuild).toBeUndefined();
  });

  it("prepares before verification while keeping install and verification read-only for sources", () => {
    expect(scripts.prepare).toBe("husky");
    expect(scripts.check).toBe("dev-tools check");
    expect(scripts["check:project"]).toBe(
      "turbo run '//#check:static' --env-mode=loose && pnpm check:types",
    );
    expect(scripts.check).not.toContain("pnpm format &&");
    expect(scripts["pr:new"]).toContain(
      "pnpm pr:prepare --require-clean && pnpm verify && pnpm pr:push",
    );
    expect(scripts.precommit).toBe("pnpm check --prepare");
    expect(hook.trim()).toBe("pnpm precommit");
  });

  it("only schedules uncached staged tasks without the static graph", () => {
    expect(turboConfig.tasks["//#check:tasks"].dependsOn).toContain("//#check:secrets");
    for (const name of ["biome", "markdown", "skills", "catalogs", "agents"]) {
      const task = `check:staged:${name}`;
      expect(turboConfig.tasks["//#check:tasks"].dependsOn).toContain(`//#${task}`);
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
