import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { clean } from "./clean.ts";

function seed(root: string, paths: string[]) {
  for (const path of paths) {
    const file = join(root, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, "{}");
  }
}

describe("clean:all", () => {
  let root: string;

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "clean-workspace-"));
    execFileSync("git", ["init", "-q"], { cwd: root });
  });

  afterEach(() => rmSync(root, { force: true, recursive: true }));

  it("previews and removes generated output once across the workspace", () => {
    const outputs = [
      ".turbo/cache/item",
      ".playwright-mcp/image.png",
      "reports/jscpd/report.json",
      "visual-report-attempt-2.html",
      "node_modules/.vitest-cache/item",
      "apps/studio/.next/cache/item",
      "apps/studio/tsconfig.build.tsbuildinfo",
      "apps/studio/test-results/failed.png",
      "apps/studio/playwright-report/index.html",
      "apps/studio/screenshots/test.png",
      "apps/storybook/storybook-static/index.html",
      "apps/storybook/node_modules/.tmp/tsconfig.app.tsbuildinfo",
      "packages/ui/dist/index.js",
      "packages/ui/node_modules/.vite/deps/item",
      "tools/cli/coverage/index.html",
    ];
    const keep = [
      ".env.local",
      ".turbo/config.json",
      "output/cv.pdf",
      "node_modules/pkg/dist/index.js",
      "apps/studio/package.json",
      "apps/studio/uitests/__screenshots__/baseline.png",
      "apps/storybook/package.json",
      "packages/ui/package.json",
      "packages/ui/src/reports/index.ts",
      "tools/cli/package.json",
      "tools/notes/dist/index.js",
    ];
    seed(root, [...outputs, ...keep]);
    const preview = clean(root, ["--dry-run"]);
    expect(preview).toContain(join("apps", "studio", "test-results"));
    for (const path of outputs) expect(existsSync(join(root, path))).toBe(true);

    expect(clean(root, [])).toEqual(preview);
    for (const path of outputs) expect(existsSync(join(root, path))).toBe(false);
    for (const path of keep) expect(existsSync(join(root, path))).toBe(true);
    expect(clean(root, [])).toEqual([]);
  });

  it("skips symlinks and refuses unknown arguments before deleting anything", () => {
    seed(root, ["saved/.cache/item", "saved/package.json", "saved/dist/file", "reports/item"]);
    mkdirSync(join(root, "apps"));
    for (const path of ["apps/linked", "node_modules", "screenshots"]) {
      symlinkSync(join(root, "saved"), join(root, path), "junction");
    }
    expect(() => clean(root, ["--dryrun"])).toThrow();
    expect(clean(root, [])).toEqual(["reports"]);
    expect(existsSync(join(root, "saved/.cache/item"))).toBe(true);
    expect(existsSync(join(root, "saved/dist/file"))).toBe(true);
  });

  it("stops before deleting tracked content", () => {
    seed(root, ["reports/local", "screenshots/baseline.png"]);
    execFileSync("git", ["add", "-f", "screenshots/baseline.png"], { cwd: root });
    expect(() => clean(root, [])).toThrow(/tracked/);
    expect(existsSync(join(root, "reports/local"))).toBe(true);
    expect(existsSync(join(root, "screenshots/baseline.png"))).toBe(true);
  });
});
