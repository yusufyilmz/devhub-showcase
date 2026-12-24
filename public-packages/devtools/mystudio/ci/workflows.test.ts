import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { parse } from "yaml";

import { project } from "../../agents/skills/fixture.ts";
import { repoRoot } from "../../shared/repository/repository.ts";
import { deploymentSelection } from "./changes.ts";

function yaml(path: string) {
  return parse(readFileSync(join(repoRoot, path), "utf8"));
}

function versionFixture(fixture: ReturnType<typeof project>, env: NodeJS.ProcessEnv) {
  // Let the real CLI consume the note with the repo's public-package settings.
  fixture.write("package.json", '{"name":"fixture","private":true}');
  fixture.write("pnpm-workspace.yaml", 'packages: ["public-packages/*", "apps/*", "packages/*"]');
  fixture.write(".changeset/config.json", JSON.stringify(yaml(".changeset/config.json")));
  for (const [dir, name] of [
    ["apps/studio", "mystudio"],
    ["apps/stories", "storybook"],
  ]) {
    fixture.write(`${dir}/package.json`, JSON.stringify({ name, private: true, version: "1.0.0" }));
  }
  return spawnSync(join(repoRoot, "node_modules/.bin/changeset"), ["version"], {
    cwd: fixture.root,
    encoding: "utf8",
    env,
  });
}

describe("GitHub workflows", () => {
  it("isolates Changesets PRs, read-only validation and publishing on main", () => {
    const workflow = yaml(".github/workflows/publish.yml");
    expect(workflow.permissions).toEqual({ contents: "read" });
    expect(Object.keys(workflow.on).sort()).toEqual(["pull_request", "push"]);
    expect(workflow.on.pull_request.branches).toEqual(["main"]);
    expect(workflow.on.pull_request.paths).toContain(".changeset/**");
    expect(workflow.on.push.branches).toEqual(["main"]);
    expect(workflow.on.push.paths).toContain(".changeset/**");
    expect(workflow.concurrency["cancel-in-progress"]).toBe(false);

    const { packages, publish, version } = workflow.jobs;
    const merge = packages.steps.find((step: { id?: string }) => step.id === "merge");
    expect(merge.if).toContain("github.event_name == 'push'");
    expect(merge.if).toContain("github.event.forced == false");
    expect(merge.run).toContain("commits/$GITHUB_SHA/pulls");
    expect(merge.run).toContain("--check-merge");
    expect(packages.permissions).toEqual({ contents: "read", "pull-requests": "read" });
    expect(packages.outputs.merge).toContain("steps.merge.outputs.merge");
    expect(version.if).toContain("github.event_name == 'push'");
    expect(version.if).toContain("github.ref == 'refs/heads/main'");
    expect(version.if).toContain("github.repository == 'yusufyilmz/mystudio'");
    expect(version.permissions).toEqual({ contents: "write", "pull-requests": "write" });
    const mode = packages.steps.find((step: { id?: string }) => step.id === "mode");
    expect(mode?.uses).toMatch(/^changesets\/action\/select-mode@[a-f0-9]{40}$/);
    expect(mode.if).toBe("github.event_name == 'push'");
    expect(packages.outputs.mode).toContain("steps.mode.outputs.mode");
    expect(version.if).toContain("needs.packages.outputs.mode == 'version'");
    expect(version.steps.at(-1).uses).toMatch(/^changesets\/action\/version@[a-f0-9]{40}$/);
    // Keep the skip instruction out of the PR title and the resulting merge commit.
    expect(version.steps.at(-1).with).toMatchObject({
      "commit-message": "chore: release shared packages [skip ci]",
      "pr-title": "chore: release shared packages",
      script: "pnpm changeset:version",
    });
    expect(JSON.stringify(version)).not.toMatch(/NPM_TOKEN|id-token|publish-script/);
    expect(JSON.stringify(packages)).not.toMatch(/secrets\.|id-token|NPM_TOKEN/);
    expect(packages.steps).toContainEqual(
      expect.objectContaining({
        if: "github.event_name == 'pull_request'",
        run: "pnpm verify:changeset --since origin/main",
      }),
    );
    expect(packages.steps).toContainEqual(
      expect.objectContaining({
        env: { NPM_RELEASE_DIR: expect.any(String) },
        run: "pnpm test:publish",
      }),
    );
    expect(publish.needs).toBe("packages");
    expect(publish.if).toContain("github.event_name == 'push'");
    expect(publish.if).toContain("needs.packages.outputs.merge == github.sha");
    expect(publish.if).toContain("github.ref == 'refs/heads/main'");
    expect(publish.if).toContain("github.repository == 'yusufyilmz/mystudio'");
    expect(publish.if).toContain("github.event.repository.private == false");
    expect(publish.if).toContain("needs.packages.outputs.releases != ''");
    expect(packages.outputs.releases).toContain("steps.release.outputs.releases");
    const upload = packages.steps.find((step: { uses?: string }) =>
      step.uses?.startsWith("actions/upload-artifact@"),
    );
    expect(upload.if).toContain("steps.release.outputs.releases != ''");
    expect(publish.environment).toBe("npm");
    expect(publish.permissions).toEqual({ contents: "read", "id-token": "write" });
    for (const job of [version, packages, publish]) {
      expect(job.steps[0].with["persist-credentials"]).toBe(false);
      // Only check out the event SHA. Never substitute the PR head or a moving ref.
      expect(job.steps[0].with.ref).toBeUndefined();
    }
    const last = publish.steps.at(-1);
    expect(last.run).toBe("node public-packages/devtools/mystudio/pack/release.mjs");
    expect(JSON.stringify(publish.steps.slice(0, -1))).not.toMatch(/secrets\.|NPM_TOKEN/);
    expect(last.env.NODE_AUTH_TOKEN).toContain("secrets.NPM_TOKEN");
    expect(last.env.NPM_RELEASE_MERGE).toContain("needs.packages.outputs.merge");
    expect(last.env.NPM_RELEASE_PACKAGES).toContain("needs.packages.outputs.releases");
  });

  it("only selects stable increases for packages in changesets consumed by the merge", ({
    onTestFinished,
  }) => {
    const { steps } = yaml(".github/workflows/publish.yml").jobs.packages;
    const gate = steps.find((step: { id?: string }) => step.id === "release");
    expect(gate?.if).toBe("steps.merge.outputs.merge == github.sha");
    expect(gate.run).toContain("git rev-parse HEAD^1");
    const fixture = project();
    onTestFinished(fixture.cleanup);
    const env: NodeJS.ProcessEnv = {
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_AUTHOR_NAME: "Fixture",
      GIT_COMMITTER_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "Fixture",
      HOME: fixture.root,
      NODE_ENV: "test",
      PATH: process.env.PATH,
    };
    const git = (...args: string[]) =>
      execFileSync("git", args, { cwd: fixture.root, encoding: "utf8", env }).trim();
    git("init", "--quiet");
    const empty = git("write-tree");
    const manifest = (name: string, version: string) =>
      fixture.write(
        `public-packages/${name}/package.json`,
        JSON.stringify({
          name: `@mystudio/${name}`,
          publishConfig: { access: "public" },
          version,
        }),
      );
    const check = (before: string, version?: string) => {
      if (version) manifest("ui", version);
      const parent = git("commit-tree", before, "-m", "before");
      git("update-ref", "HEAD", git("commit-tree", before, "-p", parent, "-m", "release"));
      const output = fixture.write("output", "");
      const result = spawnSync("bash", ["-eo", "pipefail", "-c", gate.run], {
        cwd: fixture.root,
        env: { ...env, GITHUB_OUTPUT: output, GITHUB_WORKSPACE: repoRoot },
      });
      return { output: readFileSync(output, "utf8").trim(), status: result.status };
    };
    const skip = { output: "releases=", status: 0 };
    expect(check(empty, "0.1.0")).toEqual(skip);
    for (const name of ["devtools", "services", "ui"]) manifest(name, "0.1.9");
    git("add", "public-packages");
    expect(check(git("write-tree"), "0.1.10")).toEqual(skip);
    fixture.write(".changeset/ui.md", '---\n"@mystudio/ui": patch\n---\n\nFix UI.\n');
    git("add", ".changeset");
    const previous = git("write-tree");
    expect(check(previous, "0.1.10")).toEqual(skip);
    manifest("ui", "0.1.9");
    const versioned = versionFixture(fixture, env);
    expect(versioned.status, versioned.stdout + versioned.stderr).toBe(0);
    const readPackage = (name: string) =>
      JSON.parse(readFileSync(join(fixture.root, "public-packages", name, "package.json"), "utf8"));
    expect(readPackage("ui")).toMatchObject({
      publishConfig: { access: "public" },
      version: "0.1.10",
    });
    expect(readPackage("services").version).toBe("0.1.9");
    expect(readFileSync(join(fixture.root, "public-packages/ui/CHANGELOG.md"), "utf8")).toContain(
      "Fix UI.",
    );
    expect(check(previous)).toEqual({ output: "releases=ui", status: 0 });
    manifest("services", "0.3.0");
    expect(check(previous, "0.1.9")).toEqual(skip);
    expect(check(previous, "0.1.8")).toEqual(skip);
    expect(check(previous, "0.1.10")).toEqual({ output: "releases=ui", status: 0 });
    expect(check(previous, "0.2.0-rc.1")).toEqual({ output: "", status: 1 });
    git("update-ref", "HEAD", git("commit-tree", empty, "-m", "no parent"));
    const missing = spawnSync("bash", ["-eo", "pipefail", "-c", gate.run], {
      cwd: fixture.root,
      env: { ...env, GITHUB_OUTPUT: fixture.write("output", ""), GITHUB_WORKSPACE: repoRoot },
    });
    expect(missing.status).not.toBe(0);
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
      ["audit", 'pnpm check:health --audit --pr --github-output "$GITHUB_OUTPUT"'],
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

  it("fails ready pull requests on new duplicate code", () => {
    const { steps } = yaml(".github/workflows/ci.yml").jobs.quality;
    // The base branch must be present to compare against.
    expect(steps[0].with["fetch-depth"]).toBe(0);
    expect(steps).toContainEqual(
      expect.objectContaining({
        if: expect.stringContaining("!github.event.pull_request.draft"),
        run: "pnpm check:duplicates --baseline-from-ref origin/main --fail-on-new-clones",
      }),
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
      // Linux bash rejects other names; the older bash on macOS lets them through.
      expect(name).toMatch(/^[A-Z_]+$/);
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
