import { runScript, scriptManager } from "../../shared/cli/run.ts";
import { repoRoot } from "../../shared/repository/repository.ts";
import { manifest } from "./staged.ts";

type Scripts = Record<string, string>;
type RunOptions = { base?: string; dryRun?: boolean; head?: string };

/** Use the version that checks only changes once there is a commit to compare with. */
export function selectScripts(names: string[], scripts: Scripts, base?: string): string[] {
  const missing = names.filter((name) => !scripts[name]?.trim());
  if (missing.length) {
    throw new Error(`Unknown package.json script: ${missing.join(", ")}. Add it or fix the name.`);
  }
  return names.map((name) => {
    const affected = `${name}:affected`;
    return base && scripts[affected]?.trim() ? affected : name;
  });
}

/** Run root package.json scripts in order and stop at the first failure. */
export function runScripts(label: string, names: string[], options: RunOptions): number {
  const { base, dryRun, head } = options;
  const selected = selectScripts(names, manifest(repoRoot).scripts ?? {}, base);
  // Turbo and the :affected scripts read the same comparison variables.
  const env = {
    ...process.env,
    ...(base ? { TURBO_SCM_BASE: base } : {}),
    ...(base && head ? { TURBO_SCM_HEAD: head } : {}),
  };
  for (const [index, name] of selected.entries()) {
    console.info(`[${label} ${index + 1}/${selected.length}] ${scriptManager()} ${name}`);
    if (dryRun) continue;
    const status = runScript(name, [], env);
    if (status !== 0) {
      console.error(`${label} stopped: ${scriptManager()} ${name} failed (exit ${status}).`);
      return status;
    }
  }
  return 0;
}
