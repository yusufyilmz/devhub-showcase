import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { repoRoot } from "../repository/repository.ts";

export function run(command: string, args: string[], cwd = repoRoot, env = process.env): number {
  const result = spawnSync(command, args, { cwd, env, stdio: "inherit" });
  if (result.error) console.error(result.error.message);
  return result.status ?? 1;
}

export function projectManifest(root = repoRoot): {
  packageManager?: string;
  scripts?: Record<string, string>;
} {
  const file = join(root, "package.json");
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
}

/** Keep pnpm as the default for existing callers without a pin or lockfile. */
export function scriptManager(root = repoRoot) {
  const { packageManager } = projectManifest(root);
  if (packageManager) return packageManager.startsWith("npm@") ? "npm" : "pnpm";
  const has = (file: string) => existsSync(join(root, file));
  return !has("pnpm-lock.yaml") &&
    !has("pnpm-workspace.yaml") &&
    (has("package-lock.json") || has("npm-shrinkwrap.json"))
    ? "npm"
    : "pnpm";
}

export function runScript(name: string, args: string[] = [], env = process.env) {
  const manager = scriptManager();
  const separator = manager === "npm" && args.length ? ["--"] : [];
  return run(manager, ["run", name, ...separator, ...args], repoRoot, env);
}

/** npm exec may download a missing binary. Use only the host's installed tools. */
export function toolCommand(name: string, args: string[], root = repoRoot): [string, string[]] {
  return scriptManager(root) === "npm"
    ? [join(root, "node_modules/.bin", name), args]
    : ["pnpm", ["exec", name, ...args]];
}

export function runTool(name: string, args: string[], root = repoRoot): number {
  return run(...toolCommand(name, args, root), root);
}
