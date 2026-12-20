import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { parse } from "yaml";

import { repoRoot } from "../shared/repository.ts";
import { deploymentSelection } from "./changes.ts";

function yaml(path: string) {
  return parse(readFileSync(join(repoRoot, path), "utf8"));
}

describe("GitHub workflows", () => {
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
