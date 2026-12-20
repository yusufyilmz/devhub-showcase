import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { repoRoot } from "../../shared/repository.ts";
import { healthTasks } from "./turbo.ts";

describe("repository health", () => {
  it("runs each live check once, sharing the source scan across three checks", () => {
    const { scripts } = JSON.parse(readFileSync(resolve(repoRoot, "package.json"), "utf8"));
    expect(scripts.health).toBe("dev-tools health");
    expect(scripts["check:health"]).toBe("pnpm health");
    const { tasks } = JSON.parse(readFileSync(resolve(repoRoot, "turbo.json"), "utf8"));
    const jobs = healthTasks(repoRoot);
    expect(jobs.length).toBeGreaterThan(0);
    expect(new Set(jobs).size).toBe(jobs.length);
    expect(jobs).not.toContain("check:source:scan");
    for (const job of jobs) {
      expect(tasks[`//#${job}`].cache, job).toBe(false);
      expect(scripts[job], job).toBeTruthy();
    }
    for (const name of ["dead-css", "file-size", "todos"]) {
      if (!jobs.includes(`check:${name}`)) continue;
      expect(tasks[`//#check:${name}`].dependsOn).toEqual(["//#check:source:scan"]);
    }
    expect(tasks["//#check:source:scan"].cache).toBe(false);
    expect(scripts["check:source:scan"]).toBe("dev-tools health --scan-sources");
  });
});
