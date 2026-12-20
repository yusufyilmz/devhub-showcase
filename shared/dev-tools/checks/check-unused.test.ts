import { spawnSync } from "node:child_process";
import { chmodSync } from "node:fs";
import { delimiter, join } from "node:path";

import { describe, expect, it } from "vitest";

import { configFile } from "../shared/configs.ts";
import { project } from "../skills/fixture.ts";

describe("Knip checks", () => {
  it.each([
    [
      "unused",
      ["--code", "--reporter", "json"],
      ["--exports", "--include-entry-exports", "--reporter", "json"],
    ],
    ["unused", ["--deps"], ["--dependencies"]],
    ["unused", ["--files"], ["--files"]],
    ["unused", ["--namespaces"], ["--include", "nsExports,nsTypes"]],
    ["unused", ["raw", "--files"], ["--files"]],
    ["circular", [], ["--cycles", "--reporter", "cycles"]],
  ] as const)(
    "runs %s %j with the same configuration from the workspace root",
    (folder, args, expected) => {
      const f = project();
      try {
        f.write("package.json", "{}");
        const bin = f.write("pnpm", '#!/bin/sh\nprintf "%s\\n" "$@"\nexit 3\n');
        chmodSync(bin, 0o755);
        const result = spawnSync(
          process.execPath,
          [join(import.meta.dirname, `check-${folder}.ts`), ...args],
          {
            cwd: f.root,
            encoding: "utf8",
            env: {
              ...process.env,
              HEALTH_RESULTS_DIR: "",
              PATH: f.root + delimiter + process.env.PATH,
            },
          },
        );
        expect(result.status, result.stderr).toBe(3);
        expect(result.stdout.trim().split("\n")).toEqual([
          "exec",
          "knip",
          "--config",
          configFile("knip.json", f.root),
          ...expected,
        ]);
      } finally {
        f.cleanup();
      }
    },
  );
});
