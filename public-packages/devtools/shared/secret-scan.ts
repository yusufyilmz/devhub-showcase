import fs from "node:fs";
import path from "node:path";

import { createConsoleUI } from "./logger/console-ui.ts";

const skipped = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  "coverage",
  ".next",
  "storybook-static",
]);
const patterns = [
  /BEGIN (?:RSA |OPENSSH )?PRIVATE KEY/,
  /sk_live_[0-9A-Za-z]+/,
  /AKIA[0-9A-Z]{16}/,
];

function walk(dir: string, files: string[], unreadable: string[]): void {
  let entries: fs.Dirent[];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    unreadable.push(dir);
    return;
  }
  for (const entry of entries) {
    if (skipped.has(entry.name)) continue;
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(target, files, unreadable);
    else if (entry.isFile()) files.push(target);
  }
}

export function scanWorktree(directory: string) {
  const log = createConsoleUI("secrets");
  const root = path.resolve(directory);
  const files: string[] = [];
  const unreadable: string[] = [];
  walk(root, files, unreadable);
  let found = 0;
  for (const file of files) {
    let text = "";
    try {
      text = fs.readFileSync(file, "utf8");
    } catch {
      unreadable.push(file);
      continue;
    }
    if (!patterns.some((pattern) => pattern.test(text))) continue;
    found += 1;
    log.error(`Possible secret: ${path.relative(root, file)}`);
  }
  if (unreadable.length) {
    for (const file of unreadable) log.error(`Could not read: ${path.relative(root, file) || "."}`);
    log.error(`Scan incomplete. Unreadable paths: ${unreadable.length}`);
    return 2;
  }
  if (found > 0) return 1;
  log.success("No obvious secrets found.");
  return 0;
}
