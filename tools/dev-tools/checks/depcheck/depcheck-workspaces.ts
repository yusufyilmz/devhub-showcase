import { spawnSync } from "node:child_process";
import { join, relative } from "node:path";

import { createConsoleUI } from "../../shared/logger/console-ui.ts";
import { repoRoot, workspacePackageDirs } from "../../shared/repository.ts";

export const defaultConfig = join(import.meta.dirname, ".depcheckrc");

/** A clean depcheck report is a success line. Anything else is the finding list. */
export function formatDepcheckOutput(output: string): { lines: string[]; ok: boolean } {
  const text = output.trim();
  if (text === "" || text === "No depcheck issue") return { lines: [], ok: true };
  return { lines: text.split(/\r?\n/).filter((line) => line !== ""), ok: false };
}

export function runDepcheckWorkspaces(input: {
  config?: string;
  root: string;
  run: (directory: string, config: string) => number;
}): number {
  const config = input.config ?? defaultConfig;
  let status = 0;
  for (const directory of workspacePackageDirs(input.root)) {
    const code = input.run(directory, config);
    status = Math.max(status, code);
  }
  return status;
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

export function checkDependencies(config: string, args: string[], workspaces: boolean): number {
  const root = repoRoot;
  const log = createConsoleUI("depcheck");
  const health = Boolean(process.env.HEALTH_RESULTS_DIR);
  function check(directory: string, config: string) {
    const name = relative(root, directory) || ".";
    if (!health) log.start(name);
    const result = spawnSync("pnpm", ["exec", "depcheck", directory, "--config", config, ...args], {
      cwd: root,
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
  if (!workspaces) return check(root, config);
  const code = runDepcheckWorkspaces({ config, root, run: check });
  if (!health && code === 0) log.success("All workspace packages passed depcheck.");
  return code;
}
