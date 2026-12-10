import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { Command } from "commander";

import { setFailure } from "../shared/helpers.ts";

const repoRoot = fileURLToPath(new URL("../../../", import.meta.url));

// Delegate to root scripts so the CLI and package.json cannot drift apart.
const checks = {
  catalogs: "check:catalogs",
  complexity: "check:complexity",
  docs: "check:docs",
  duplicates: "check:duplicates",
  exports: "check:exports",
  links: "check:links",
  lint: "check:lint",
  secrets: "check:secrets:worktree",
  skills: "check:skills",
  types: "check:types",
  unused: "check:unused",
} as const;

function runCheck(script: string, extra: string[]): number {
  const result = spawnSync("pnpm", ["run", script, ...extra], {
    cwd: repoRoot,
    stdio: "inherit",
  });
  return result.status ?? 1;
}

const program = new Command("check").description("Repository checks");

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
