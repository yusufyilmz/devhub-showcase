import { spawnSync } from "node:child_process";
import { lstat, readFile, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";

import { Command, Option } from "commander";

import { projectManifest, run, runScript, scriptManager } from "../../shared/cli/run.ts";
import { createConsoleUI } from "../../shared/logger/console-ui.ts";
import { hostDirectory } from "../../shared/repository/project.ts";
import { repoRoot } from "../../shared/repository/repository.ts";

const log = createConsoleUI("setup");
const defaultsFile = join(repoRoot, ".env.development");

type SetupOptions = {
  development?: boolean;
  supabase?: boolean;
  skipInstall?: boolean;
  skipSupabase?: boolean;
  withE2e?: boolean;
};

function localSupabaseDefaults() {
  const result = spawnSync("supabase", ["status", "-o", "json", "--workdir", hostDirectory()], {
    cwd: repoRoot,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (result.error || result.status !== 0) {
    throw new Error(
      "Local Supabase status unavailable. Install the CLI, start Docker and start the local stack, then retry.",
    );
  }
  const status: { API_URL: string; PUBLISHABLE_KEY?: string; ANON_KEY?: string } = JSON.parse(
    result.stdout,
  );
  const endpoint = new URL(status.API_URL);
  if (
    endpoint.protocol !== "http:" ||
    !["localhost", "127.0.0.1", "[::1]"].includes(endpoint.hostname) ||
    endpoint.username ||
    endpoint.password
  ) {
    throw new Error("Supabase status must return an HTTP loopback API URL.");
  }
  const key = status.PUBLISHABLE_KEY || status.ANON_KEY;
  if (typeof key !== "string" || !key || /[\r\n"\\]/.test(key)) {
    throw new Error("Local Supabase status did not return a valid public key.");
  }
  return { key, url: endpoint.origin };
}

async function setupDevelopment(supabase = false) {
  const target = join(hostDirectory(), ".env.development.local");
  try {
    await lstat(target);
    log.info("Existing app .env.development.local preserved.");
    return;
  } catch (error) {
    if (!(error instanceof Error && "code" in error && error.code === "ENOENT")) throw error;
  }
  let defaults = await readFile(defaultsFile, "utf8");
  if (supabase) {
    const local = localSupabaseDefaults();
    defaults = defaults
      .replace(/^NEXT_PUBLIC_SUPABASE_URL=.*$/m, `NEXT_PUBLIC_SUPABASE_URL=${local.url}`)
      .replace(
        /^NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=.*$/m,
        `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="${local.key}"`,
      );
  }
  await writeFile(target, defaults, { flag: "wx", mode: 0o600 });
  log.success(`Created ${relative(repoRoot, target)}. Shell variables take precedence.`);
}

function step(label: string, execute: () => number) {
  log.start(label);
  const status = execute();
  if (status) process.exit(status);
}

function script(name: string) {
  step(name, () => runScript(name));
}

function supabaseReady() {
  const result = spawnSync("supabase", ["status", "--workdir", hostDirectory()], {
    cwd: repoRoot,
    stdio: "ignore",
  });
  return result.status === 0;
}

async function setup(options: SetupOptions) {
  if (options.development) return setupDevelopment(options.supabase);
  if (options.supabase) throw new Error("--supabase requires --development");
  const { scripts = {} } = projectManifest();
  const database =
    !options.skipSupabase && Boolean(scripts["supabase:start"] || scripts["supabase:migrate"]);
  if (database && !(scripts["supabase:start"] && scripts["supabase:migrate"])) {
    throw new Error("Define both supabase:start and supabase:migrate or use --skip-supabase.");
  }
  if (options.withE2e && !scripts["setup:e2e"])
    throw new Error("Define setup:e2e in package.json to use --with-e2e.");
  if (!options.skipInstall) {
    step("Install dependencies", () =>
      scriptManager() === "npm"
        ? run("npm", ["ci"])
        : run("pnpm", ["install", "--frozen-lockfile"]),
    );
  }
  if (scripts["generate:catalogs"]) script("generate:catalogs");
  if (database) {
    if (!supabaseReady()) script("supabase:start");
    script("supabase:migrate");
    await setupDevelopment(true);
  } else {
    await setupDevelopment().catch((error: NodeJS.ErrnoException) => {
      if (error.code !== "ENOENT" || error.path !== defaultsFile) throw error;
      log.info("No .env.development defaults to copy.");
    });
  }
  if (options.withE2e) script("setup:e2e");
  log.success("Setup complete.");
}

if (import.meta.main) {
  const program = new Command("devtools setup")
    .description("Prepare MyStudio or create only the development defaults")
    .addOption(
      new Option("--development", "Only initialize the app environment if missing").conflicts([
        "skipInstall",
        "skipSupabase",
        "withE2e",
      ]),
    )
    .option("--supabase", "With --development, use the running local Supabase stack")
    .option("--skip-install", "Skip dependency installation")
    .option("--skip-supabase", "Skip Supabase startup and local migrations")
    .option("--with-e2e", "Install Chromium for browser tests")
    .action(setup);
  try {
    await program.parseAsync();
  } catch (error) {
    log.error(
      error instanceof SyntaxError
        ? "Could not parse local Supabase status JSON."
        : error instanceof Error
          ? error.message
          : "Workspace setup failed.",
    );
    process.exitCode = 1;
  }
}
