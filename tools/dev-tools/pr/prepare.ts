import { comparisonBase } from "./affected.ts";
import { runScripts } from "./scripts.ts";
import { dirty } from "./staged.ts";

type PrepareOptions = { dryRun?: boolean; requireClean?: boolean };

export function prepare(scripts: string[], { dryRun, requireClean }: PrepareOptions): number {
  const status = runScripts("prepare", scripts, { base: comparisonBase(), dryRun });
  if (status === 0 && requireClean && !dryRun && dirty(true)) {
    throw new Error(
      "Preparation left uncommitted changes. Review git status, commit them and try again.",
    );
  }
  return status;
}
