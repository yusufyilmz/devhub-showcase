import { spawnSync } from "node:child_process";
import {
  chmodSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { repoRoot } from "../../shared/repository/repository.ts";

describe("database type generation", () => {
  let root: string;
  let target: string;

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "devtools-typegen-"));
    target = join(root, "database/schema.ts");
    mkdirSync(dirname(target), { recursive: true });
    mkdirSync(join(root, "clients/frontend"), { recursive: true });
    writeFileSync(
      join(root, "repo-cli.json"),
      JSON.stringify({
        hostManifest: "clients/frontend/package.json",
        supabase: { typesFile: "database/schema.ts" },
      }),
    );
    writeFileSync(join(root, "pnpm-workspace.yaml"), "packages: [clients/*]\n");
    writeFileSync(join(root, "biome.json"), "{}");
    writeFileSync(target, "previous\n");
    symlinkSync(join(repoRoot, "node_modules"), join(root, "node_modules"));
  });
  afterEach(() => rmSync(root, { force: true, recursive: true }));

  function run(supabase: string) {
    const file = join(root, "supabase");
    writeFileSync(file, `#!/bin/sh\necho "$*" > "${root}/args.txt"\n${supabase}\n`);
    chmodSync(file, 0o755);
    return spawnSync(process.execPath, [join(import.meta.dirname, "cli.ts")], {
      cwd: root,
      encoding: "utf8",
      env: { ...process.env, PATH: `${root}:${process.env.PATH}` },
    });
  }

  it("writes formatted types from the local database", () => {
    const result = run(`printf 'export type Database = {"public": {Tables: {}}}'`);
    expect(result.status, result.stderr).toBe(0);
    const types = readFileSync(target, "utf8");
    expect(types).toContain("devtools generate types");
    expect(types).toContain("export type Database = { public: { Tables: {} } };\n");
    const args = readFileSync(join(root, "args.txt"), "utf8");
    expect(args).toContain("--local");
    expect(args).toContain("clients/frontend");
    expect(args).not.toContain("--linked");
  });

  it.each([
    ["the database is not running", "exit 1"],
    ["the output has no Database type", "exit 0"],
    ["the output is cut off", "printf 'export type Database = {'"],
  ])("keeps the previous types when %s", (_, supabase) => {
    expect(run(supabase).status).toBe(1);
    expect(readFileSync(target, "utf8")).toBe("previous\n");
  });
});
