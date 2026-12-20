import { spawnSync } from "node:child_process";

import { fixtureEnv } from "./fixture-env.mjs";

const result = spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], {
  env: { ...process.env, ...fixtureEnv },
  stdio: "inherit",
});
process.exitCode = result.status ?? 1;
