import { spawnSync } from "node:child_process";

import { Command } from "commander";

import { toolCommand } from "../shared/cli/run.ts";
import { settings } from "../shared/settings.ts";
import { resultsDirOption } from "./health/options.ts";
import { result, runHealthCheck } from "./health/result.ts";

export function accessibility() {
  const run = spawnSync(
    ...toolCommand("biome", [
      "lint",
      "--only=a11y",
      "--reporter=json",
      "--max-diagnostics=none",
      ...(settings.health?.accessibility ?? settings.health?.sources ?? ["."]),
    ]),
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  if (run.error || run.status === null) throw new Error("Biome unavailable");
  type Diagnostic = { category: string; location: { path: string; start: { line: number } } };
  const { diagnostics }: { diagnostics: Diagnostic[] } = JSON.parse(run.stdout);
  const items = diagnostics
    .filter((d) => d.category?.startsWith("lint/a11y/"))
    .map(({ category, location }) => `${location.path}:${location.start.line} ${category}`);
  if (run.status && !items.length) throw new Error("Biome failed");
  return result(
    "accessibility",
    items.sort(),
    "Static Biome accessibility rules in the selected source directories.",
  );
}

if (import.meta.main) {
  new Command("devtools check accessibility")
    .addOption(resultsDirOption())
    .description("Check source files using Biome accessibility rules")
    .action(({ resultsDir }) => runHealthCheck("accessibility", accessibility, resultsDir))
    .parse();
}
