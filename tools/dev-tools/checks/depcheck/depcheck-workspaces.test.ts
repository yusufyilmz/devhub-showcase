import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { workspacePackageDirs } from "../../shared/repository.ts";
import {
  formatDepcheckOutput,
  healthStatus,
  runDepcheckWorkspaces,
} from "./depcheck-workspaces.ts";

describe("depcheck workspaces", () => {
  it("checks each app, package, and tool that has its own package.json", () => {
    const root = mkdtempSync(join(tmpdir(), "depcheck-workspaces-"));
    writeFileSync(join(root, "pnpm-workspace.yaml"), "packages: [apps/*, packages/*, tools/*]");
    mkdirSync(join(root, "apps", "studio"), { recursive: true });
    mkdirSync(join(root, "packages", "ui"), { recursive: true });
    mkdirSync(join(root, "packages", "ui", "nested"), { recursive: true });
    mkdirSync(join(root, "tools", "dev-tools"), { recursive: true });
    mkdirSync(join(root, "tools", "notes"), { recursive: true });
    writeFileSync(join(root, "apps", "studio", "package.json"), "{}");
    writeFileSync(join(root, "packages", "ui", "package.json"), "{}");
    writeFileSync(join(root, "packages", "ui", "nested", "package.json"), "{}");
    writeFileSync(join(root, "tools", "dev-tools", "package.json"), "{}");

    const calls: Array<{ config: string; directory: string }> = [];
    const code = runDepcheckWorkspaces({
      root,
      run: (directory, config) => {
        calls.push({ config, directory });
        return directory.endsWith("/packages/ui") ? 1 : 0;
      },
    });

    expect(workspacePackageDirs(root)).toEqual([
      join(root, "apps", "studio"),
      join(root, "packages", "ui"),
      join(root, "tools", "dev-tools"),
    ]);
    const config = join(import.meta.dirname, ".depcheckrc");
    expect(calls).toEqual([
      { config: config, directory: join(root, "apps", "studio") },
      { config: config, directory: join(root, "packages", "ui") },
      { config: config, directory: join(root, "tools", "dev-tools") },
    ]);
    expect(code).toBe(1);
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
