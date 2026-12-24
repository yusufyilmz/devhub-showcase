import { readFileSync } from "node:fs";
import { join, relative } from "node:path";

import { describe, expect, it } from "vitest";

import { parse } from "yaml";

import { repoRoot, workspacePackageDirs } from "../../shared/repository/repository.ts";

function config(path: string) {
  return parse(readFileSync(join(repoRoot, path), "utf8"));
}

describe("workspace visibility", () => {
  it("denies public dependencies on private packages and keeps libraries out of apps", () => {
    const { tags } = config("turbo.json").boundaries;
    expect(tags.public.dependencies.deny).toContain("private");
    expect(tags.private.dependencies.deny).toContain("app");
  });

  // Repository test helpers resolve this monorepo's layout, so they stay out of the npm package.
  const workspaceOnlyExports: Record<string, string[]> = {
    "public-packages/devtools": ["./mocks/*", "./pglite-setup", "./playwright", "./vitest/*"],
  };

  it("keeps only the npm workspaces publishable", () => {
    expect(config("package.json").private).toBe(true);
    const roots = config("pnpm-workspace.yaml").packages;
    expect(roots).toEqual(["apps/*", "packages/*", "public-packages/*"]);
    for (const workspace of workspacePackageDirs(repoRoot)) {
      const dir = relative(repoRoot, workspace);
      const manifest = config(`${dir}/package.json`);
      const { tags } = config(`${dir}/turbo.json`);
      const isPublic = dir.startsWith("public-packages/");
      expect(tags, dir).toContain(isPublic ? "public" : "private");
      expect(manifest.private === true, dir).toBe(!isPublic);
      if (!isPublic) continue;
      expect(manifest.name).toMatch(/^@mystudio\//);
      expect(manifest.publishConfig.access).toBe("public");
      expect(manifest.files).toContain("dist");
      expect(manifest.repository.directory).toBe(dir);
      const workspaceOnly = workspaceOnlyExports[dir] ?? [];
      expect(
        workspaceOnly.filter((key) => !(key in manifest.exports)),
        dir,
      ).toEqual([]);
      expect(Object.keys(manifest.publishConfig.exports).sort()).toEqual(
        Object.keys(manifest.exports)
          .filter((key) => !workspaceOnly.includes(key))
          .sort(),
      );
    }
  });
});
