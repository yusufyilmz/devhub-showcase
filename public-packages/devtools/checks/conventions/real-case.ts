import { readdirSync } from "node:fs";
import { join } from "node:path";

/**
 * Returns the path with the casing stored on disk, or undefined when a segment is missing.
 * Git lists a case-only rename under its old name until it is staged, so callers use the disk name.
 */
export function exactCasePath(root: string, file: string): string | undefined {
  const parts = file.split("/");
  const resolved: string[] = [];
  let current = root;
  for (const part of parts) {
    let entries: string[];
    try {
      entries = readdirSync(current);
    } catch {
      return undefined;
    }
    const match =
      entries.find((entry) => entry === part) ??
      entries.find((entry) => entry.toLowerCase() === part.toLowerCase());
    if (!match) return undefined;
    resolved.push(match);
    current = join(current, match);
  }
  return resolved.join("/");
}
