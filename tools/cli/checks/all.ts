import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { createConsoleUI } from "../shared/logger/console-ui.ts";
import { CHECK_ALL_STEPS, runCheckAll, validateVerifyArgs } from "./resume.ts";

const repoRoot = fileURLToPath(new URL("../../../", import.meta.url));

validateVerifyArgs(process.argv.slice(2));

process.exitCode = runCheckAll({
  log: createConsoleUI("verify"),
  run: (script) => {
    const result = spawnSync("pnpm", ["run", script], {
      cwd: repoRoot,
      stdio: "inherit",
    });
    return result.status ?? 1;
  },
  steps: CHECK_ALL_STEPS,
});
