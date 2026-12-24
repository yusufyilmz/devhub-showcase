import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { formatDepcheckOutput, healthStatus } from "./depcheck-workspaces.ts";
import { repoRoot, workspacePackageDirs } from "./repository/repository.ts";

describe("depcheck workspaces", () => {
  it("finds each app, package, and tool that has its own package.json", () => {
    const root = mkdtempSync(join(tmpdir(), "depcheck-workspaces-"));
    writeFileSync(
      join(root, "pnpm-workspace.yaml"),
      "packages: [apps/*, packages/*, public-packages/*, tools/*]",
    );
    mkdirSync(join(root, "apps", "studio"), { recursive: true });
    mkdirSync(join(root, "packages", "ui"), { recursive: true });
    mkdirSync(join(root, "packages", "ui", "nested"), { recursive: true });
    mkdirSync(join(root, "public-packages", "devtools"), { recursive: true });
    mkdirSync(join(root, "tools", "notes"), { recursive: true });
    writeFileSync(join(root, "apps", "studio", "package.json"), "{}");
    writeFileSync(join(root, "packages", "ui", "package.json"), "{}");
    writeFileSync(join(root, "packages", "ui", "nested", "package.json"), "{}");
    writeFileSync(join(root, "public-packages", "devtools", "package.json"), "{}");

    expect(workspacePackageDirs(root)).toEqual([
      join(root, "apps", "studio"),
      join(root, "packages", "ui"),
      join(root, "public-packages", "devtools"),
    ]);
    rmSync(root, { recursive: true });
  });

  // Turbo skips a workspace that has no matching script, so a missing one would go unnoticed.
  it("gives every workspace the script that Turbo runs", () => {
    for (const directory of workspacePackageDirs(repoRoot)) {
      const { scripts } = JSON.parse(readFileSync(join(directory, "package.json"), "utf8"));
      expect(scripts?.depcheck, directory).toBe('devtools check depcheck --workspace "$PWD"');
    }
  });

  // Turbo rejects a root task whose script calls turbo directly, which would break health and audits.
  it("keeps direct turbo calls out of root task scripts", () => {
    const read = (file: string) => JSON.parse(readFileSync(join(repoRoot, file), "utf8"));
    const { tasks } = read("turbo.json");
    const direct = Object.entries<string>(read("package.json").scripts).filter(
      ([name, script]) => tasks[`//#${name}`] && /\bturbo run\b/.test(script),
    );
    expect(direct).toEqual([]);
  });

  it("checks only the chosen workspace and reports its findings", () => {
    const root = mkdtempSync(join(tmpdir(), "depcheck-workspace-"));
    const cli = join(import.meta.dirname, "../checks/check-depcheck.ts");
    const check = (health = "") =>
      spawnSync(process.execPath, [cli, "--workspace", root], {
        cwd: repoRoot,
        encoding: "utf8",
        env: { ...process.env, HEALTH_RESULTS_DIR: health },
      });
    writeFileSync(join(root, "package.json"), '{"name":"example"}');
    expect(check().status).toBe(0);
    writeFileSync(join(root, "package.json"), '{"dependencies":{"left-out":"1"}}');
    const failed = check();
    expect(failed.status).not.toBe(0);
    expect(failed.stdout + failed.stderr).toContain("left-out");
    expect(check(root).status).toBe(1);
    expect(
      spawnSync(process.execPath, [cli, "--workspace", root, "--results-dir", root], {
        cwd: repoRoot,
      }).status,
    ).toBe(1);
    rmSync(root, { recursive: true });
  });

  it("distinguishes review findings from failed collection despite the same depcheck exit", () => {
    expect(healthStatus(0, "No depcheck issue")).toBe(0);
    expect(healthStatus(255, "Unused dependencies\n* example")).toBe(1);
    expect(healthStatus(255, "Unused devDependencies\n* other")).toBe(1);
    expect(healthStatus(255, "Missing dependencies\n* example: ./file.ts")).toBe(1);
    expect(healthStatus(255, "")).toBe(2);
    expect(healthStatus(null, "")).toBe(2);
  });

  it("recognizes packages imported only from CSS and still checks TypeScript", ({
    onTestFinished,
  }) => {
    const root = mkdtempSync(join(tmpdir(), "depcheck-css-"));
    onTestFinished(() => rmSync(root, { recursive: true }));
    writeFileSync(
      join(root, "package.json"),
      JSON.stringify({ dependencies: { "@example/font": "1", widget: "1" } }),
    );
    writeFileSync(join(root, "theme.css"), '@import "@example/font/index.css";');
    writeFileSync(join(root, "index.ts"), 'import "widget";');
    const cli = join(import.meta.dirname, "../checks/check-depcheck.ts");
    const run = () =>
      spawnSync(process.execPath, [cli, "--workspace", root], {
        cwd: repoRoot,
        encoding: "utf8",
      });
    const used = run();
    expect(used.status, used.stdout + used.stderr).toBe(0);
    writeFileSync(join(root, "theme.css"), "");
    const unused = run();
    expect(unused.status).not.toBe(0);
    expect(unused.stdout + unused.stderr).toContain("@example/font");
  });

  it("treats a clean depcheck report as success and keeps finding lines", () => {
    expect(formatDepcheckOutput("No depcheck issue\n")).toEqual({ lines: [], ok: true });
    expect(formatDepcheckOutput("")).toEqual({ lines: [], ok: true });
    expect(
      formatDepcheckOutput(
        "Unused dependencies\n* tailwindcss\nMissing dependencies\n* vitest: ./a.test.ts\n",
      ),
    ).toEqual({
      lines: [
        "Unused dependencies",
        "* tailwindcss",
        "Missing dependencies",
        "* vitest: ./a.test.ts",
      ],
      ok: false,
    });
  });
});
