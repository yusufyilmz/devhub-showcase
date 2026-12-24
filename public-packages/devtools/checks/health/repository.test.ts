import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { repoRoot } from "../../shared/repository/repository.ts";
import { healthTasks } from "./turbo.ts";

describe("repository health", () => {
  it("splits the full checks between CI, PR health and the PR audit without overlap", () => {
    const health = healthTasks(repoRoot, "//#health:pr:tasks");
    const audit = healthTasks(repoRoot, "//#quality:pr:tasks");
    const fullAudit = healthTasks(repoRoot, "//#check:quality:tasks");
    expect([...audit, "check:packages"].sort()).toEqual(fullAudit.sort());
    const all = [...health, ...audit, "check:docs:format", "check:i18n"];
    expect(all.sort()).toEqual(healthTasks().sort());
    expect(new Set(all).size).toBe(all.length);
    expect(health).toContain("check:accessibility");
    expect(audit).toContain("check:workspaces:depcheck");
    expect(audit).toContain("check:conventions");
  });

  it("runs each live check once, sharing the source scan across three checks", () => {
    const { scripts } = JSON.parse(readFileSync(resolve(repoRoot, "package.json"), "utf8"));
    expect(scripts["check:health"]).toBe("devtools check health");
    const { tasks } = JSON.parse(readFileSync(resolve(repoRoot, "turbo.json"), "utf8"));
    const jobs = healthTasks(repoRoot);
    expect(jobs.length).toBeGreaterThan(0);
    expect(new Set(jobs).size).toBe(jobs.length);
    expect(jobs).not.toContain("check:source:scan");
    for (const job of jobs) {
      expect(tasks[`//#${job}`].cache, job).toBe(false);
      expect(scripts[job], job).toBeTruthy();
    }
    for (const name of ["css", "file-size", "todos"]) {
      expect(jobs).toContain(`check:${name}`);
      expect(tasks[`//#check:${name}`].dependsOn).toEqual(["//#check:source:scan"]);
    }
    expect(tasks["//#check:source:scan"].cache).toBe(false);
    expect(scripts["check:source:scan"]).toBe("devtools check health --scan-sources");
  });
});
