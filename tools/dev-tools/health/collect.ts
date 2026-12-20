import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { detailedResult, incomplete } from "./result.ts";
import { turboChecks } from "./turbo.ts";

export function collect(names: string[], group?: string) {
  const directory = mkdtempSync(join(tmpdir(), "health-"));
  try {
    return turboChecks(names, directory, group).map((task) => detailedResult(directory, task));
  } catch {
    return names.map(incomplete);
  } finally {
    rmSync(directory, { force: true, recursive: true });
  }
}
