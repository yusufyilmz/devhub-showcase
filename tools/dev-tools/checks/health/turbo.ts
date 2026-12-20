import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

import { repoRoot } from "../../shared/repository.ts";
import type { Check } from "./result.ts";

type Task = { taskId: string; execution?: { exitCode?: number } };

const group = "//#health:tasks";

export function healthTasks(root = repoRoot): string[] {
  const { tasks } = JSON.parse(readFileSync(resolve(root, "turbo.json"), "utf8"));
  const ids: string[] = tasks[group].dependsOn;
  if (!Array.isArray(ids) || !ids.length || ids.some((id) => !/^\/\/#[\w:-]+$/.test(id)))
    throw new Error(`Expected root tasks in ${group}.dependsOn`);
  return ids.map((id) => id.slice(3));
}

export function summarize(tasks: Task[], expected: string[]): Check[] {
  return expected.map((name) => {
    const code = tasks.find(({ taskId }) => taskId === `//#${name}`)?.execution?.exitCode;
    if (code === 0) return { findings: [], name, note: "", status: "pass" };
    return {
      findings: [],
      name,
      note: `${code === undefined ? "No result" : `Exit ${code}`}. Run pnpm ${name} for details.`,
      status: code === 1 ? "review" : "incomplete",
    };
  });
}

export function turboChecks(expected: string[], directory: string): Check[] {
  const dir = ".turbo/runs";
  const before = new Set(existsSync(dir) ? readdirSync(dir) : []);
  const run = spawnSync(
    "turbo",
    ["run", group, "--env-mode=loose", "--continue=always", "--summarize"],
    {
      env: { ...process.env, HEALTH_RESULTS_DIR: directory },
      stdio: process.stdout.isTTY ? "inherit" : "ignore",
    },
  );
  if (run.error || run.signal) throw new Error("Turbo interrupted");
  for (const file of readdirSync(dir).reverse()) {
    if (before.has(file) || !file.endsWith(".json")) continue;
    const summary = JSON.parse(readFileSync(`${dir}/${file}`, "utf8"));
    if (!summary.execution.command.split(" ").includes(group)) continue;
    const checks = summarize(summary.tasks, expected);
    if (checks.length && (!run.status || checks.some((check) => check.status !== "pass")))
      return checks;
  }
  throw new Error("No matching Turbo summary");
}
