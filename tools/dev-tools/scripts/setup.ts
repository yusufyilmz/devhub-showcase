import { spawnSync } from "node:child_process";
import { lstat, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { Command, Option } from "commander";

import { createConsoleUI } from "../shared/logger/console-ui.ts";
import { repoRoot } from "../shared/repository.ts";

const log = createConsoleUI("setup");
const studio = join(repoRoot, "apps/my-dev-studio");
const target = join(studio, ".env.development.local");

type SetupOptions = {
  development?: boolean;
  supabase?: boolean;
  skipInstall?: boolean;
  skipSupabase?: boolean;
  withE2e?: boolean;
};

function localSupabaseDefaults() {
  const result = spawnSync("supabase", ["status", "-o", "json", "--workdir", studio], {
    cwd: repoRoot,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (result.error || result.status !== 0) {
    throw new Error(
      "Local Supabase status unavailable. Install the CLI, start Docker and run pnpm supabase:start from the repository root, then retry.",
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
  try {
    await lstat(target);
    log.info("Existing app .env.development.local preserved.");
    return;
  } catch (error) {
    if (!(error instanceof Error && "code" in error && error.code === "ENOENT")) throw error;
  }
  let defaults = await readFile(join(repoRoot, ".env.development"), "utf8");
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
  log.success(
    "Created apps/my-dev-studio/.env.development.local. Shell variables take precedence. This file overrides .env.local during development.",
  );
  log.info(
    "For local login, use pnpm devstudio:db:start:full when starting your local stack to access Supabase Studio, then create a confirmed disposable user, set LOCAL_TEST_LOGIN=true and its email/password in this ignored file, then run pnpm --filter my-dev-studio dev.",
  );
}

function run(...args: string[]) {
  log.start(`pnpm ${args.join(" ")}`);
  const result = spawnSync("pnpm", args, { cwd: repoRoot, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

function supabaseReady() {
  const result = spawnSync("supabase", ["status", "--workdir", studio], {
    cwd: repoRoot,
    stdio: "ignore",
  });
  return result.status === 0;
}

async function setup(options: SetupOptions) {
  if (options.development) return setupDevelopment(options.supabase);
  if (options.supabase) throw new Error("--supabase requires --development");
  if (!options.skipInstall) run("install", "--frozen-lockfile");
  run("generate:catalogs");
  if (!options.skipSupabase) {
    if (!supabaseReady()) {
      log.info("Local Supabase is not running. Starting the stack.");
      run("devstudio:db:start");
    }
    run("supabase:migrate");
    await setupDevelopment(true);
  } else {
    // The local environment file is optional for setup without Supabase.
    await setupDevelopment().catch(() => log.warning("Skipped local environment setup."));
  }
  if (options.withE2e) run("setup:e2e");
  log.success("Setup complete. Run pnpm dev:studio when Supabase is up.");
}

if (import.meta.main) {
  const program = new Command("dev-tools setup")
    .description("Prepare the local workspace or create only the development defaults")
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
