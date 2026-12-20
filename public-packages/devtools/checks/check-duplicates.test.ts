import { spawnSync } from "node:child_process";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { repoRoot } from "../shared/repository.ts";

describe("duplicates CLI", () => {
  it("uses project-relative scan paths and output even with a nested config", () => {
    const result = spawnSync(
      process.execPath,
      [join(import.meta.dirname, "check-duplicates.ts"), "--debug"],
      {
        cwd: repoRoot,
        encoding: "utf8",
      },
    );
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout)).toMatchObject({
      output_dir: "reports/jscpd",
      paths: ["apps", "packages", "public-packages"],
      threshold: 5,
    });
  });
});
