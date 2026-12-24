import { spawnSync } from "node:child_process";
import { relative } from "node:path";

import { toolCommand } from "./cli/run.ts";
import { configFile } from "./configs.ts";
import { createConsoleUI } from "./logger/console-ui.ts";
import { repoRoot } from "./repository/repository.ts";

export const defaultConfig = configFile(".depcheckrc");

/** A clean depcheck report is a success line. Anything else is the finding list. */
export function formatDepcheckOutput(output: string): { lines: string[]; ok: boolean } {
  const text = output.trim();
  if (text === "" || text === "No depcheck issue") return { lines: [], ok: true };
  return { lines: text.split(/\r?\n/).filter((line) => line !== ""), ok: false };
}

// depcheck exits -1 (255) both for findings and for errors such as a missing config.
export function healthStatus(code: number | null, output: string) {
  if (code === 0) return 0;
  if (
    code === 255 &&
    /^(?:Unused (?:dependencies|devDependencies)|Missing dependencies)\r?\n\* /.test(output)
  )
    return 1;
  return 2;
}

export function checkDependencies(
  config: string,
  args: string[],
  directory: string,
  health = false,
): number {
  const log = createConsoleUI("depcheck");
  const name = relative(repoRoot, directory) || ".";
  if (!health) log.start(name);
  const result = spawnSync(...toolCommand("depcheck", [directory, "--config", config, ...args]), {
    cwd: repoRoot,
    encoding: "utf8",
    stdio: ["inherit", "pipe", "pipe"],
  });
  if (health) return healthStatus(result.status, result.stdout ?? "");
  const code = result.status ?? 1;
  const report = formatDepcheckOutput(result.stdout ?? "");
  const errors = (result.stderr ?? "").trim();
  if (code === 0 && report.ok) log.success(`${name} passed`);
  else {
    if (report.lines.length > 0) log.details(report.lines);
    if (errors) log.details(errors.split(/\r?\n/));
    log.error(`${name} failed with exit ${code}`);
  }
  if (result.error) log.error(result.error.message);
  return code;
}
