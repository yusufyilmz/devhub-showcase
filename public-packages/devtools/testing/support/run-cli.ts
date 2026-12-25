import { format } from "node:util";

import { vi } from "vitest";

class ExitSignal extends Error {}

/**
 * Runs a CLI entry file inside the test worker and returns what `spawnSync` would. This skips the
 * Node startup and module loading that dominate CLI tests.
 *
 * Modules are reset first, so constants read at import time, such as `repoRoot`, follow `cwd`.
 * Child processes and relative `fs` paths still use the worker's folder. Keep a real `spawnSync`
 * test for each CLI, and for anything that depends on the environment, stdin or those paths.
 */
export async function runCli(file: string, args: string[] = [], { cwd }: { cwd?: string } = {}) {
  let stdout = "";
  let stderr = "";
  const out = (chunk: unknown) => {
    stdout += String(chunk);
    return true;
  };
  const err = (chunk: unknown) => {
    stderr += String(chunk);
    return true;
  };
  const outLine = (...values: unknown[]) => void out(`${format(...values)}\n`);
  const errLine = (...values: unknown[]) => void err(`${format(...values)}\n`);
  const { argv, exitCode } = process;
  const spies = [
    vi.spyOn(process.stdout, "write").mockImplementation(out),
    vi.spyOn(process.stderr, "write").mockImplementation(err),
    vi.spyOn(console, "log").mockImplementation(outLine),
    vi.spyOn(console, "info").mockImplementation(outLine),
    vi.spyOn(console, "warn").mockImplementation(errLine),
    vi.spyOn(console, "error").mockImplementation(errLine),
    vi.spyOn(process, "exit").mockImplementation((code) => {
      if (code !== undefined) process.exitCode = code;
      throw new ExitSignal();
    }),
    ...(cwd ? [vi.spyOn(process, "cwd").mockReturnValue(cwd)] : []),
  ];

  process.argv = [process.execPath, file, ...args];
  process.exitCode = undefined;
  vi.resetModules();
  try {
    await import(file);
  } catch (error) {
    if (!(error instanceof ExitSignal)) {
      errLine(error);
      process.exitCode = 1;
    }
  }
  const status = Number(process.exitCode ?? 0);

  for (const spy of spies) spy.mockRestore();
  process.argv = argv;
  process.exitCode = exitCode;
  return { status, stderr, stdout };
}
