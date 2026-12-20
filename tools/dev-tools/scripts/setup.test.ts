import { spawnSync } from "node:child_process";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

function fixture() {
  const root = mkdtempSync(join(tmpdir(), "dev-tools-setup-"));
  const app = join(root, "apps/my-dev-studio");
  const target = join(app, ".env.development.local");
  const commands = join(root, "commands.txt");
  mkdirSync(app, { recursive: true });
  writeFileSync(join(root, "pnpm-workspace.yaml"), "packages: [apps/*]\n");
  writeFileSync(
    join(root, ".env.development"),
    "NEXT_PUBLIC_SUPABASE_URL=default\nNEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=default\n",
  );
  writeFileSync(commands, "");
  function tool(name: string, body: string) {
    const file = join(root, name);
    writeFileSync(file, `#!/bin/sh\necho "${name} $*" >> "$COMMANDS"\n${body}\n`);
    chmodSync(file, 0o755);
  }
  tool("pnpm", "exit 0");
  tool("supabase", `echo '{"API_URL":"http://127.0.0.1:54321","PUBLISHABLE_KEY":"fixture-key"}'`);
  return {
    cleanup: () => rmSync(root, { force: true, recursive: true }),
    commands: () => readFileSync(commands, "utf8"),
    run: (...args: string[]) =>
      spawnSync(process.execPath, [join(import.meta.dirname, "setup.ts"), ...args], {
        cwd: app,
        encoding: "utf8",
        env: { COMMANDS: commands, NODE_ENV: "test", PATH: root },
      }),
    target,
    tool,
  };
}

describe("workspace setup", () => {
  let f: ReturnType<typeof fixture>;
  beforeEach(() => {
    f = fixture();
  });
  afterEach(() => f.cleanup());

  it("shows help for both modes and rejects mixed options before running anything", () => {
    expect(f.run("--help").stdout).toContain("--development");
    expect(f.run("--development", "--help").stdout).toContain("--supabase");
    expect(f.run("--development", "--with-e2e").status).toBe(1);
    expect(f.run("--supabase").status).toBe(1);
    expect(f.commands()).toBe("");
    expect(existsSync(f.target)).toBe(false);
  });

  it("sets local defaults only once from the caller's repository", () => {
    const first = f.run("--development", "--supabase");
    expect(first.status, first.stderr).toBe(0);
    expect(first.stdout + first.stderr).not.toContain("fixture-key");
    expect(readFileSync(f.target, "utf8")).toContain("http://127.0.0.1:54321");
    writeFileSync(f.target, "keep\n");
    expect(f.run("--development", "--supabase").status).toBe(0);
    expect(readFileSync(f.target, "utf8")).toBe("keep\n");
    expect(f.commands().trim().split("\n")).toHaveLength(1);
  });

  it("rejects hosted defaults before writing a file", () => {
    f.tool("supabase", `echo '{"API_URL":"https://example.org","ANON_KEY":"fixture-key"}'`);
    const result = f.run("--development", "--supabase");
    expect(result.status).toBe(1);
    expect(result.stdout + result.stderr).not.toContain("fixture-key");
    expect(existsSync(f.target)).toBe(false);
  });

  it("preserves the skip flags and optional browser setup", () => {
    const result = f.run("--skip-install", "--skip-supabase", "--with-e2e");
    expect(result.status, result.stderr).toBe(0);
    expect(f.commands().trim().split("\n")).toEqual(["pnpm generate:catalogs", "pnpm setup:e2e"]);
    expect(readFileSync(f.target, "utf8")).toContain("NEXT_PUBLIC_SUPABASE_URL=default");
  });

  it("starts a missing stack before migrating and stops on a failed step", () => {
    f.tool("supabase", "exit 1");
    f.tool("pnpm", 'if [ "$1" = "supabase:migrate" ]; then exit 6; fi');
    const result = f.run("--with-e2e");
    expect(result.status).toBe(6);
    expect(f.commands().trim().split("\n")).toEqual([
      "pnpm install --frozen-lockfile",
      "pnpm generate:catalogs",
      expect.stringMatching(/^supabase status --workdir /),
      "pnpm devstudio:db:start",
      "pnpm supabase:migrate",
    ]);
    expect(existsSync(f.target)).toBe(false);
  });
});
