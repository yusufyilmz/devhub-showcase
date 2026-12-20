import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join, relative } from "node:path";

import { Command } from "commander";

import { createConsoleUI } from "../shared/logger/console-ui.ts";
import { repoRoot } from "../shared/repository.ts";

const target = join(repoRoot, "packages/types/src/supabase/database.generated.ts");
const header =
  "// Generated from the local database by pnpm supabase:typegen. Do not edit.\n// Put custom column types in types.ts.\n\n";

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
  const studio = join(repoRoot, "apps/my-dev-studio");
  const types = capture("supabase", [
    "gen",
    "types",
    "--local",
    "--lang",
    "typescript",
    "--schema",
    "public",
    "--workdir",
    studio,
  ]);
  if (!types.includes("export type Database")) throw new Error("No Database type was returned");
  const biome = join(repoRoot, "node_modules/.bin/biome");
  const formatted = capture(biome, ["format", "--stdin-file-path=database.ts"], types);
  writeFileSync(target, header + formatted);
}

new Command("typegen")
  .description("Generate database types from the local Supabase database")
  .action(() => {
    const log = createConsoleUI("typegen");
    try {
      generate();
      log.success(`Updated ${relative(repoRoot, target)}`);
    } catch (error) {
      log.error(error instanceof Error ? error.message : String(error));
      log.info("Run pnpm supabase:setup to start the database and apply migrations, then retry.");
      process.exitCode = 1;
    }
  })
  .parse();
