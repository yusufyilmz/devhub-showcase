import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";

import { Command } from "commander";

import { projectManifest, scriptManager } from "../../shared/cli/run.ts";
import { createConsoleUI } from "../../shared/logger/console-ui.ts";
import { hostDirectory, projectPath } from "../../shared/repository/project.ts";
import { repoRoot } from "../../shared/repository/repository.ts";
import { settings } from "../../shared/settings.ts";

function header() {
  if (projectManifest().scripts?.["supabase:typegen"] && scriptManager() === "pnpm") {
    return "// Generated from the local database by pnpm supabase:typegen. Do not edit.\n// Put custom column types in types.ts.\n\n";
  }
  return "// Generated from the local database by devtools generate types. Do not edit.\n\n";
}

function capture(command: string, args: string[], input?: string): string {
  const result = spawnSync(command, args, {
    cwd: repoRoot,
    encoding: "utf8",
    input,
    maxBuffer: 16 * 1024 * 1024,
    stdio: [input === undefined ? "ignore" : "pipe", "pipe", "inherit"],
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} exited with ${result.status}`);
  return result.stdout;
}

// Finish every step before writing, so a stopped database never empties the checked-in types.
function generate() {
  const file = settings.supabase?.typesFile;
  if (!file?.endsWith(".ts"))
    throw new Error(
      "Configure supabase.typesFile in repo-cli.json with a relative .ts output path.",
    );
  const target = projectPath(repoRoot, file);
  const types = capture("supabase", [
    "gen",
    "types",
    "--local",
    "--lang",
    "typescript",
    "--schema",
    "public",
    "--workdir",
    hostDirectory(),
  ]);
  if (!types.includes("export type Database")) throw new Error("No Database type was returned");
  const biome = join(repoRoot, "node_modules/.bin/biome");
  const formatted = capture(biome, ["format", "--stdin-file-path=database.ts"], types);
  if (!formatted.includes("export type Database"))
    throw new Error("No formatted database types were returned");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, header() + formatted);
  return target;
}

new Command("devtools generate types")
  .description("Generate database types from the local Supabase database")
  .action(() => {
    const log = createConsoleUI("typegen");
    try {
      const target = generate();
      log.success(`Updated ${relative(repoRoot, target)}`);
    } catch (error) {
      log.error(error instanceof Error ? error.message : String(error));
      process.exitCode = 1;
    }
  })
  .parse();
