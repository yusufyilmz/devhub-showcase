import { spawnSync } from "node:child_process";

import { repoRoot } from "../shared/repository.ts";

export function run(command: string, args: string[], cwd = repoRoot, env = process.env): number {
  const result = spawnSync(command, args, { cwd, env, stdio: "inherit" });
  if (result.error) console.error(result.error.message);
  return result.status ?? 1;
}

export function runTool(name: string, args: string[]): number {
  return run("pnpm", ["exec", name, ...args]);
}
