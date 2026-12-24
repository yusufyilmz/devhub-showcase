import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { sourceFiles } from "../../shared/filesystem/source-files.ts";
import { readSettings } from "../../shared/settings.ts";
import { fileSize } from "./files.ts";
import { type Check, runHealthCheck } from "./result.ts";
import { todos } from "./todos.ts";
import { healthTasks } from "./turbo.ts";
import { deadCss } from "./unused-css.ts";

const scanners = { css: deadCss, "file-size": fileSize, todos };

export function sourceFindings(files: Iterable<[string, string]>, names = Object.keys(scanners)) {
  const active = Object.entries(scanners)
    .filter(([name]) => names.includes(name))
    .map(([name, create]) => [name, create()] as const);
  for (const [file, text] of files) {
    for (const [name, scanner] of active) {
      if (name === "css" || !file.endsWith(".module.css")) scanner.add(file, text);
    }
  }
  return Object.fromEntries(active.map(([name, scanner]) => [name, scanner.finish()]));
}

export function* sources(): Generator<[string, string]> {
  const root = process.cwd();
  const paths = readSettings(root).health?.sources ?? ["."];
  for (const file of sourceFiles(root, paths, true)) {
    if (!/\.(?:[mc]?[jt]sx?|css)$/.test(file) || /\.(?:generated|d)\.ts$/.test(file)) continue;
    if (existsSync(file)) yield [file, readFileSync(file, "utf8")];
  }
}

// Turbo shares one traversal for the configured scans. Individual CLIs work without Turbo.
export function runSourceCheck(name: keyof typeof scanners, directory?: string) {
  function inspect(): Check {
    const checks = directory
      ? JSON.parse(readFileSync(join(directory, "sources.json"), "utf8"))
      : sourceFindings(sources(), [name]);
    return checks[name];
  }
  runHealthCheck(name, inspect, directory);
}

export function scanSources(directory?: string) {
  if (!directory) return;
  const names = healthTasks().map((name) => name.replace(/^check:/, ""));
  writeFileSync(join(directory, "sources.json"), JSON.stringify(sourceFindings(sources(), names)), {
    flag: "wx",
    mode: 0o600,
  });
}
