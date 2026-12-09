import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { createConsoleUI } from "../shared/logger/console-ui.ts";

const log = createConsoleUI("setup");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const studio = path.join(root, "apps/my-dev-studio");
const args = new Set(process.argv.slice(2));
const allowed = new Set(["--skip-install", "--skip-supabase", "--with-e2e"]);
for (const argument of args) {
  if (!allowed.has(argument)) {
    log.error("Usage: pnpm setup [--skip-install] [--skip-supabase] [--with-e2e]");
    process.exit(1);
  }
}

function run(command, arguments_, { optional = false } = {}) {
  const label = [command, ...arguments_].join(" ");
  log.start(label);
  const result = spawnSync(command, arguments_, {
    cwd: root,
    encoding: "utf8",
    env: process.env,
    stdio: "inherit",
  });
  if (result.status !== 0) {
    if (optional) return false;
    process.exit(result.status ?? 1);
  }
  return true;
}

function supabaseReady() {
  const result = spawnSync("supabase", ["status", "--workdir", studio], {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "ignore", "pipe"],
  });
  return result.status === 0;
}

if (!args.has("--skip-install")) {
  run("pnpm", ["install", "--frozen-lockfile"]);
}

run("pnpm", ["generate:catalogs"]);

if (!args.has("--skip-supabase")) {
  if (!supabaseReady()) {
    log.info("Local Supabase is not running; starting the stack.");
    run("pnpm", ["devstudio:db:start"]);
  }
  run("pnpm", ["supabase:migrate"]);
  run("node", ["tools/cli/scripts/setup-development.mjs", "--supabase"]);
} else {
  run("node", ["tools/cli/scripts/setup-development.mjs"], { optional: true });
}

if (args.has("--with-e2e")) {
  run("pnpm", ["setup:e2e"]);
}

log.success("Setup complete. Run pnpm dev --hostname 127.0.0.1 --port 3100 when Supabase is up.");
