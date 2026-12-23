import { renameSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { read } from "../agents/discover.ts";

/** Swaps in a generated file, unless someone changed it since it was read. */
export function replaceFile(root: string, name: string, previous: string, output: string) {
  const temp = join(root, `.${name}.${process.pid}.tmp`);
  writeFileSync(temp, output, { flag: "wx" });
  try {
    if ((read(root, name) ?? "") !== previous)
      throw new Error(`${name} changed during generation. Retry after reviewing the edit.`);
    renameSync(temp, join(root, name));
  } catch (error) {
    unlinkSync(temp);
    throw error;
  }
}
