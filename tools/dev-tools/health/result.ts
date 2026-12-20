import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { createConsoleUI } from "../shared/logger/console-ui.ts";

export type Build = { id: string; bytes: number };
export type Check = {
  name: string;
  status: "pass" | "review" | "skipped" | "incomplete";
  note: string;
  findings: string[];
  build?: Build;
  baseline?: number;
};

export function result(name: string, findings: string[], note: string): Check {
  return { findings, name: `check:${name}`, note, status: findings.length ? "review" : "pass" };
}

export function incomplete(name: string): Check {
  return {
    findings: [],
    name,
    note: `Could not collect results. Run pnpm ${name} to investigate.`,
    status: "incomplete",
  };
}

function resultPath(directory: string, name: string) {
  return join(directory, `${encodeURIComponent(name)}.json`);
}

export function saveResult(directory: string, check: Check) {
  writeFileSync(resultPath(directory, check.name), JSON.stringify(check), {
    flag: "wx",
    mode: 0o600,
  });
}

export function detailedResult(directory: string, task: Check): Check {
  const file = resultPath(directory, task.name);
  if (!existsSync(file) || task.status === "incomplete") return task;
  try {
    const saved: Check = JSON.parse(readFileSync(file, "utf8"));
    if (
      saved.name !== task.name ||
      typeof saved.note !== "string" ||
      !Array.isArray(saved.findings) ||
      !saved.findings.every((item) => typeof item === "string") ||
      !["pass", "skipped", "review", "incomplete"].includes(saved.status) ||
      (task.status === "review" && (saved.status === "pass" || saved.status === "skipped"))
    )
      return incomplete(task.name);
    return saved;
  } catch {
    return incomplete(task.name);
  }
}

// Standalone checks show findings. In a health run, only the parent writes the report.
export function runHealthCheck(name: string, inspect: () => Check) {
  let check: Check;
  try {
    check = inspect();
    if (check.name !== `check:${name}`) throw new Error("Unexpected health result");
  } catch {
    check = incomplete(`check:${name}`);
  }
  const directory = process.env.HEALTH_RESULTS_DIR;
  const log = createConsoleUI(name);
  if (directory) {
    try {
      saveResult(directory, check);
    } catch {
      check = incomplete(check.name);
    }
    log.info(`${check.status} (${check.findings.length} findings)`);
  } else {
    log.info(check.note);
    for (const item of check.findings) log.info(item);
  }
  // Turbo tracks collection failures. The report retains advisory findings.
  if (check.status === "incomplete") process.exitCode = 2;
  else if (!directory && (check.status === "review" || check.status === "skipped"))
    process.exitCode = Math.max(Number(process.exitCode ?? 0), 1);
}
