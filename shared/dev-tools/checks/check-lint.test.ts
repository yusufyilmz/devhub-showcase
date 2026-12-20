import { spawnSync } from "node:child_process";
import { chmodSync, readFileSync } from "node:fs";
import { delimiter, join } from "node:path";

import { describe, expect, it } from "vitest";

import { repoRoot } from "../shared/repository.ts";
import { project } from "../skills/fixture.ts";

function lint(args: readonly string[]) {
  const f = project();
  try {
    f.write("package.json", "{}");
    const bin = f.write("pnpm", '#!/bin/sh\nprintf "%s\\n" "$@"\nexit 3\n');
    chmodSync(bin, 0o755);
    return spawnSync(process.execPath, [join(import.meta.dirname, "check-lint.ts"), ...args], {
      cwd: f.root,
      encoding: "utf8",
      env: { ...process.env, PATH: f.root + delimiter + process.env.PATH },
    });
  } finally {
    f.cleanup();
  }
}

describe("lint CLI", () => {
  it.each([
    [[], ["run", "lint"]],
    [
      ["--format", "--verbose"],
      ["exec", "biome", "format", ".", "--verbose"],
    ],
    [
      ["--assist"],
      ["exec", "biome", "check", "--formatter-enabled=false", "--linter-enabled=false", "."],
    ],
    [["--packages"], ["run", "lint:packages"]],
    [["--strict"], ["exec", "turbo", "run", "//#check:strict:tasks", "--env-mode=loose"]],
    [
      ["--strict", "--biome"],
      ["exec", "biome", "ci", "--error-on-warnings", "."],
    ],
  ] as const)("runs %j and preserves its exit status", (args, expected) => {
    const result = lint(args);
    expect(result.status, result.stderr).toBe(3);
    expect(result.stdout.trim().split("\n")).toEqual(expected);
  });

  it.each([
    [["--format", "--assist"]],
    [["--assist", "--packages"]],
    [["--strict", "--format"]],
    [["--biome"]],
  ])("rejects %j without running another check", (args) => {
    const result = lint(args);
    expect(result.status).toBe(1);
    expect(result.stdout).toBe("");
  });
});

describe("shared package imports", () => {
  it("rejects private aliases and app paths in every shared workspace, including tests and stories", () => {
    const f = project();
    try {
      f.write(".gitignore", "node_modules/\n");
      for (const file of [
        "biome.json",
        "shared/dev-tools/biome.json",
        "shared/services/biome.json",
      ]) {
        f.write(file, readFileSync(join(repoRoot, file), "utf8"));
      }
      const blocked = {
        "shared/dev-tools/command.ts": 'export { run } from "@/features/command";',
        "shared/future/src/feature.ts": 'import type { Option } from "@internal/types";',
        "shared/future/src/other.ts": 'import "../../../packages/example/src/other";',
        "shared/services/src/feature.test.ts": 'import "../../../apps/example/src/feature";',
        "shared/ui/src/Panel.stories.tsx": 'import "@internal/config/urls";',
      };
      for (const [file, source] of Object.entries(blocked)) f.write(file, source);
      f.write("apps/example/src/allowed.ts", 'import "@internal/config/urls";');
      f.write("shared/ui/src/allowed.ts", 'import "react"; import "./local";');
      const result = spawnSync(
        process.execPath,
        [
          join(repoRoot, "node_modules/@biomejs/biome/bin/biome"),
          "lint",
          "--only=style/noRestrictedImports",
          "shared",
          "apps",
        ],
        { cwd: f.root, encoding: "utf8" },
      );
      const diagnostics = result.stderr + result.stdout;
      expect(result.status, diagnostics).toBe(1);
      expect(diagnostics).toContain("noRestrictedImports");
      for (const file of Object.keys(blocked)) expect(diagnostics).toContain(file);
      expect(diagnostics).not.toContain("allowed.ts");
    } finally {
      f.cleanup();
    }
  });
});
