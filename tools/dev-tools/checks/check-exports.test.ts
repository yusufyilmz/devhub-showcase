import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const cli = join(import.meta.dirname, "check-exports.ts");

function run(...args: string[]) {
  return spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });
}

describe("package exports CLI", () => {
  it("shows help without inspecting packages and rejects unknown options", () => {
    const help = run("--help");
    expect(help.status, help.stderr).toBe(0);
    expect(help.stdout).toContain("--root");
    expect(run("--unknown").status).toBe(1);
  });

  it("checks wildcard targets, conditional exports and host rules from the selected root", ({
    onTestFinished,
  }) => {
    const root = mkdtempSync(join(tmpdir(), "export checks "));
    onTestFinished(() => rmSync(root, { force: true, recursive: true }));
    const pkg = join(root, "tools/nested/core");
    mkdirSync(join(pkg, "src"), { recursive: true });
    writeFileSync(join(root, "pnpm-workspace.yaml"), "packages: [tools/nested/*]\n");
    writeFileSync(join(root, "repo-cli.json"), JSON.stringify({ exports: { demo: ["./src/"] } }));
    writeFileSync(join(pkg, "src/index.ts"), "");
    const check = (entries: object) => {
      writeFileSync(join(pkg, "package.json"), JSON.stringify({ exports: entries, name: "demo" }));
      return run("--root", root);
    };
    const valid = check({ "./*": { default: "./src/*.ts" }, "./private": null });
    expect(valid.status, valid.stderr).toBe(0);
    const invalid = check({
      ".": "./package.json",
      "./*": "./src/*.js",
      "./missing": "./src/no.ts",
    });
    expect(invalid.status).toBe(1);
    const output = invalid.stdout + invalid.stderr;
    expect(output).toContain("outside the configured public paths");
    expect(output).toContain("matched no files");
    expect(output).toContain("is missing");
  });
});
