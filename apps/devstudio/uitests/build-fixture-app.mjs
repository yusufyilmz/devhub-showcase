// Builds Studio for the Playwright suites with the fixture `NEXT_PUBLIC_*`
// values inlined. Process env wins over `.env*` files in `next build`.
import { spawnSync } from "node:child_process";

import { fixtureServerEnv } from "./fixture-env.mjs";

const result = spawnSync("pnpm", ["exec", "next", "build"], {
  env: { ...process.env, ...fixtureServerEnv, NEXT_TELEMETRY_DISABLED: "1" },
  stdio: "inherit",
});
process.exit(result.status ?? 1);
