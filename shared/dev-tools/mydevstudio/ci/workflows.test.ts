import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { parse } from "yaml";

import { repoRoot } from "../../shared/repository.ts";
import { project } from "../../skills/fixture.ts";
import { deploymentSelection } from "./changes.ts";

function yaml(path: string) {
  return parse(readFileSync(join(repoRoot, path), "utf8"));
}

describe("GitHub workflows", () => {
  it("checks packages without credentials and only releases version changes on main", () => {
    const workflow = yaml(".github/workflows/publish.yml");
    expect(workflow.permissions).toEqual({ contents: "read" });
    expect(Object.keys(workflow.on).sort()).toEqual(["pull_request", "push"]);
    expect(workflow.on.pull_request.branches).toEqual(["main"]);
    expect(workflow.on.push).toEqual({ branches: ["main"], paths: ["shared/release.json"] });
    expect(workflow.concurrency["cancel-in-progress"]).toBe(false);

    const { packages, publish } = workflow.jobs;
    expect(JSON.stringify(packages)).not.toMatch(/secrets\.|id-token|NPM_TOKEN/);
    expect(packages.steps).toContainEqual(
      expect.objectContaining({
        env: { NPM_RELEASE_DIR: expect.any(String) },
        run: "pnpm test:publish",
      }),
    );
    expect(publish.needs).toBe("packages");
    expect(publish.if).toContain("github.event_name == 'push'");
    expect(publish.if).toContain("github.ref == 'refs/heads/main'");
    expect(publish.if).toContain("github.repository == 'yusufyilmz/mydevstudio'");
    expect(publish.if).toContain("github.event.repository.private == false");
    expect(publish.if).toContain("needs.packages.outputs.publish == 'true'");
    expect(packages.outputs.publish).toContain("steps.release.outputs.publish");
    const upload = packages.steps.find((step: { uses?: string }) =>
      step.uses?.startsWith("actions/upload-artifact@"),
    );
    expect(upload.if).toContain("steps.release.outputs.publish == 'true'");
    expect(publish.environment).toBe("npm");
    expect(publish.permissions).toEqual({ contents: "read", "id-token": "write" });
    for (const job of [packages, publish]) {
      expect(job.steps[0].with["persist-credentials"]).toBe(false);
    }
    const last = publish.steps.at(-1);
    expect(last.run).toBe("node shared/dev-tools/pack/release.mjs");
    expect(JSON.stringify(publish.steps.slice(0, -1))).not.toMatch(/secrets\.|NPM_TOKEN/);
    expect(last.env.NODE_AUTH_TOKEN).toContain("secrets.NPM_TOKEN");
  });

  it("only requests npm uploads for a stable version increase across the push", ({
    onTestFinished,
  }) => {
    const { steps } = yaml(".github/workflows/publish.yml").jobs.packages;
    const gate = steps.find((step: { id?: string }) => step.id === "release");
    expect(gate?.if).toBe("github.event_name == 'push'");
    expect(gate.env.BEFORE).toContain("github.event.before");
    const fixture = project();
    onTestFinished(fixture.cleanup);
    const env: NodeJS.ProcessEnv = {
      HOME: fixture.root,
      NODE_ENV: "test",
      PATH: process.env.PATH,
    };
    const git = (...args: string[]) =>
      execFileSync("git", args, { cwd: fixture.root, encoding: "utf8", env }).trim();
    git("init", "--quiet");
    const empty = git("write-tree");
    const script = "shared/dev-tools/pack/release.mjs";
    fixture.write(script, readFileSync(join(repoRoot, script), "utf8"));
    const manifest = "shared/release.json";
    const check = (before: string, version: string) => {
      fixture.write(manifest, JSON.stringify({ version }, null, 2));
      const output = fixture.write("output", "");
      const result = spawnSync("bash", ["-eo", "pipefail", "-c", gate.run], {
        cwd: fixture.root,
        env: { ...env, BEFORE: before, GITHUB_OUTPUT: output },
      });
      return { output: readFileSync(output, "utf8").trim(), status: result.status };
    };
    const skip = { output: "publish=false", status: 0 };
    expect(check(empty, "0.1.0")).toEqual(skip);
    fixture.write(manifest, '{"version":"0.1.9"}');
    git("add", manifest);
    const previous = git("write-tree");
    expect(check(previous, "0.1.9")).toEqual(skip);
    expect(check(previous, "0.1.8")).toEqual(skip);
    expect(check(previous, "0.1.10")).toEqual({ output: "publish=true", status: 0 });
    expect(check(previous, "0.2.0-rc.1")).toEqual({ output: "", status: 1 });
    expect(check("a".repeat(40), "0.2.0")).toEqual({ output: "", status: 1 });
  });

  it("builds production and Storybook together and requires both builds and unit tests", () => {
    const { jobs } = yaml(".github/workflows/ci.yml");
    expect(jobs.build.steps).toContainEqual(expect.objectContaining({ run: "pnpm build:verify" }));
    expect(jobs.storybook).toBeUndefined();
    expect(jobs.verify.needs).toEqual(["unit", "build"]);
    const gate = jobs.verify.steps[0];
    expect(gate.env).toEqual({
      BUILD_RESULT: expect.stringContaining("needs.build.result"),
      UNIT_RESULT: expect.stringContaining("needs.unit.result"),
    });
    const verify = (unit: string, build: string) =>
      spawnSync("bash", ["-e", "-c", gate.run], {
        env: { ...process.env, BUILD_RESULT: build, UNIT_RESULT: unit },
      }).status;
    expect(verify("success", "success")).toBe(0);
    expect(verify("failure", "success")).toBe(1);
    expect(verify("success", "failure")).toBe(1);
  });

  it("reports both advisory checks in one commit-linked comment and keeps secret scanning strict", () => {
    const { jobs, permissions } = yaml(".github/workflows/pr-health.yml");
    expect(permissions).toEqual({ contents: "read" });
    expect(jobs.checks.if).toContain("!github.event.pull_request.draft");
    expect(jobs.checks["continue-on-error"]).toBe(true);
    for (const [id, run] of [
      ["health", 'pnpm check:health --pr --github-output "$GITHUB_OUTPUT"'],
      ["audit", 'pnpm quality:audit --pr --github-output "$GITHUB_OUTPUT"'],
    ] as const) {
      expect(jobs.checks.steps).toContainEqual(
        expect.objectContaining({ "continue-on-error": true, id, run }),
      );
      expect(jobs.checks.outputs[id]).toContain(`steps.${id}.outputs.summary`);
      expect(jobs.comment.env.REPORT).toContain(`needs.checks.outputs.${id} || 'Incomplete`);
    }
    expect(jobs.comment["continue-on-error"]).toBe(true);
    expect(jobs.comment.env.REPORT).toContain("github.event.pull_request.head.sha");
    expect(jobs.comment.steps).toContainEqual(
      expect.objectContaining({
        uses: "./.github/actions/pr-comment",
        with: { body: expect.stringContaining("env.REPORT"), id: "pr-quality" },
      }),
    );
    const { secrets } = yaml(".github/workflows/ci.yml").jobs;
    expect(secrets["continue-on-error"]).toBeFalsy();
    expect(secrets.steps).toContainEqual(
      expect.objectContaining({ uses: expect.stringMatching(/^gitleaks\//) }),
    );
  });

  it("offers only manual deployments that have a deploy job", () => {
    const { on, jobs } = yaml(".github/workflows/ci.yml");
    for (const application of on.workflow_dispatch.inputs.application.options) {
      const selected = deploymentSelection(
        "workflow_dispatch",
        { inputs: { application } },
        "",
        ".",
      );
      const targets = Object.entries(selected).filter(([, value]) => value === true);
      expect(targets.length).toBeGreaterThan(0);
      for (const [target] of targets) expect(jobs[`deploy-${target}`]).toBeDefined();
    }
  });

  it("uses the workspace Playwright version for visual tests", () => {
    const version = yaml("pnpm-workspace.yaml").catalog["@playwright/test"];
    const { visual } = yaml(".github/workflows/e2e.yml").jobs;
    expect(visual.container.image).toBe(`mcr.microsoft.com/playwright:v${version}-noble`);
  });

  it("passes weekly checks only when every required step succeeded", () => {
    const { steps } = yaml(".github/workflows/weekly.yml").jobs.analysis;
    const gate = steps.find((step: { id?: string }) => step.id === "findings");
    const active = new Set(steps.map((step: { id?: string }) => step.id));
    const env: Record<string, string> = {};
    for (const [name, expression] of Object.entries<string>(gate.env)) {
      const id = /steps\.(\w+)\.outcome/.exec(expression)?.[1];
      env[name] = id && active.has(id) ? "success" : "";
    }
    const run = (outcomes: Record<string, string>) =>
      spawnSync("bash", ["-eo", "pipefail", "-c", gate.run], {
        env: { ...process.env, GITHUB_OUTPUT: "/dev/null", ...outcomes },
      }).status;
    expect(run(env)).toBe(0);
    expect(run({ ...env, COVERAGE: "failure" })).toBe(1);
  });
});
