import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { Command } from "commander";

import { setFailure } from "../shared/helpers.ts";
import { repoRoot } from "../shared/repository.ts";
import { settings } from "../shared/settings.ts";

// Expose the checks the host actually defines. Nested scripts need an explicit alias.
const { scripts = {} } = JSON.parse(readFileSync(join(repoRoot, "package.json"), "utf8"));
const checks: Record<string, string> = Object.fromEntries(
  Object.keys(scripts)
    .filter((key) => /^check:[a-z0-9-]+$/.test(key))
    .map((key) => [key.slice("check:".length), key]),
);
Object.assign(checks, settings.checks);

function runCheck(script: string, extra: string[]): number {
  const result = spawnSync("pnpm", ["run", script, ...extra], {
    cwd: repoRoot,
    stdio: "inherit",
  });
  return result.status ?? 1;
}

const program = new Command("checks").description("Repository checks");

for (const [name, script] of Object.entries(checks)) {
  program
    .command(name)
    .description(`Run ${script}`)
    .allowUnknownOption(true)
    .allowExcessArguments(true)
    .action((_options, cmd: Command) => {
      const code = runCheck(script, cmd.args);
      if (code !== 0) setFailure();
    });
}

program.parse();
