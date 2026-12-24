import { spawnSync } from "node:child_process";

import { toolCommand } from "../../shared/cli/run.ts";
import { result } from "./result.ts";

type Issue = { file: string; [key: string]: unknown };
export function knipFindings(issues: Issue[]) {
  const findings: string[] = [];
  for (const { file, ...groups } of issues) {
    for (const [category, group] of Object.entries(groups)) {
      if (!Array.isArray(group)) continue;
      for (const entry of group.flat()) {
        if (typeof entry?.name === "string")
          findings.push(`${file}:${entry.line ?? 1} ${category} ${entry.name}`);
      }
    }
  }
  return findings.sort(new Intl.Collator("en", { numeric: true }).compare);
}

export function unused(kind: "code" | "deps", args: string[]) {
  const name = `unused:${kind}`;
  const run = spawnSync(...toolCommand("knip", [...args, "--reporter", "json"], process.cwd()), {
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  });
  if (run.error || run.status === null) throw new Error("Knip unavailable");
  const findings = knipFindings(JSON.parse(run.stdout).issues);
  if (run.status && !findings.length) throw new Error("Knip failed");
  return result(name, findings, `Run pnpm check:${name} for the full Knip output.`);
}
