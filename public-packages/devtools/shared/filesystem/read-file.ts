import { lstatSync, readFileSync, realpathSync } from "node:fs";
import { join } from "node:path";

/** Reads a regular repository file, or returns undefined when it is missing. Symlinked files are refused. */
export function read(root: string, file: string) {
  const path = join(root, file);
  const entry = lstatSync(path, { throwIfNoEntry: false });
  if (!entry) return;
  if (!entry.isFile() || realpathSync(path) !== path)
    throw new Error(`Expected a regular file inside the repository: ${file}`);
  return readFileSync(path, "utf8");
}
