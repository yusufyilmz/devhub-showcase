import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { clean } from "./cli.ts";

function seed(root: string, paths: string[]) {
  for (const path of paths) {
    const file = join(root, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, "{}");
  }
}

function invoke(root: string, ...args: string[]) {
  return spawnSync(process.execPath, [join(import.meta.dirname, "cli.ts"), ...args], {
    cwd: root,
    encoding: "utf8",
  });
}

describe("workspace cleanup", () => {
  let root: string;

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "clean-workspace-"));
    execFileSync("git", ["init", "-q"], { cwd: root });
  });

  afterEach(() => rmSync(root, { force: true, recursive: true }));

  it("removes only the group each command names", () => {
    const groups = {
      "": [
        "public-packages/ui/dist/index.js",
        "public-packages/ui/tsconfig.tsbuildinfo",
        "public-packages/ui/node_modules/.tmp/tsconfig.app.tsbuildinfo",
        "public-packages/ui/storybook-static/index.html",
      ],
      "--artifacts": [
        "public-packages/ui/coverage/index.html",
        "public-packages/ui/test-results/failed.png",
        "reports/jscpd/report.json",
        "debug-storybook.log",
        "visual-report.html",
      ],
      "--cache": [
        ".turbo/cache/item",
        ".turbo/turbo-check.log",
        "node_modules/.cache/item",
        "public-packages/ui/.storybook-cache/item",
        "public-packages/ui/.turbo/turbo-build.log",
      ],
    };
    const all = Object.values(groups).flat();
    for (const [flag, removed] of Object.entries(groups)) {
      seed(root, ["public-packages/ui/package.json", ...all]);
      const result = invoke(join(root, "public-packages/ui"), ...(flag ? [flag] : []));
      expect(result.status, result.stderr).toBe(0);
      expect(all.filter((path) => !existsSync(join(root, path)))).toEqual(removed);
    }
  });

  it("clears the Next.js caches without removing the build, and lists nested paths once", () => {
    const caches = ["apps/studio/.next/cache/item", "apps/studio/.next/dev/cache/item"];
    const build = "apps/studio/.next/BUILD_ID";
    seed(root, ["apps/studio/package.json", build, ...caches]);
    expect(clean(root, { all: true, dryRun: true })).toEqual([join("apps", "studio", ".next")]);
    clean(root, { cache: true });
    for (const path of caches) expect(existsSync(join(root, path))).toBe(false);
    expect(existsSync(join(root, build))).toBe(true);
  });

  it("keeps check sources, and skips tracked output when cleaning one group", () => {
    seed(root, [
      "public-packages/devtools/package.json",
      "public-packages/devtools/checks/check-build.ts",
      "public-packages/devtools/checks/check-coverage.ts",
      "public-packages/devtools/coverage/report",
      "reports/tracked.md",
    ]);
    execFileSync("git", ["add", "-f", "reports/tracked.md"], { cwd: root });
    const nested = join(root, "public-packages/devtools");
    const help = invoke(nested, "--help").stdout;
    for (const flag of ["--artifacts", "--cache", "--all", "--dry-run"]) {
      expect(help).toContain(flag);
    }
    const preview = invoke(nested, "--artifacts", "--dry-run");
    expect(preview.stdout).toContain(join("public-packages", "devtools", "coverage"));
    expect(existsSync(join(nested, "coverage/report"))).toBe(true);
    const result = invoke(nested, "--artifacts");
    expect(result.status, result.stderr).toBe(0);
    expect(result.stderr).toContain("Skipped tracked content: reports");
    expect(existsSync(join(nested, "coverage/report"))).toBe(false);
    expect(existsSync(join(nested, "checks/check-build.ts"))).toBe(true);
    expect(existsSync(join(nested, "checks/check-coverage.ts"))).toBe(true);
    expect(existsSync(join(root, "reports/tracked.md"))).toBe(true);
  });

  it("previews and removes generated output once across the workspace", () => {
    const outputs = [
      ".turbo/cache/item",
      ".playwright-mcp/image.png",
      "reports/jscpd/report.json",
      "visual-report-attempt-2.html",
      "node_modules/.vitest-cache/item",
      "node_modules/pkg/dist/index.js",
      "apps/studio/.next/cache/item",
      "apps/studio/tsconfig.build.tsbuildinfo",
      "apps/studio/test-results/failed.png",
      "apps/studio/playwright-report/index.html",
      "apps/studio/screenshots/test.png",
      "apps/storybook-app/storybook-static/index.html",
      "apps/storybook-app/node_modules/.tmp/tsconfig.app.tsbuildinfo",
      "public-packages/ui/dist/index.js",
      "public-packages/ui/node_modules/.vite/deps/item",
      "public-packages/devtools/coverage/index.html",
    ];
    const keep = [
      ".env.local",
      ".turbo/config.json",
      "output/cv.pdf",
      "apps/studio/package.json",
      "apps/studio/uitests/__screenshots__/baseline.png",
      "apps/storybook-app/package.json",
      "public-packages/ui/package.json",
      "public-packages/ui/src/reports/index.ts",
      "public-packages/devtools/package.json",
      "tools/notes/dist/index.js",
    ];
    seed(root, [...outputs, ...keep]);
    writeFileSync(
      join(root, "pnpm-workspace.yaml"),
      "packages: [apps/*, packages/*, public-packages/*, tools/*]",
    );
    const preview = clean(root, { all: true, dryRun: true });
    expect(preview).toContain(join("apps", "studio", "test-results"));
    for (const path of outputs) expect(existsSync(join(root, path))).toBe(true);

    expect(clean(root, { all: true })).toEqual(preview);
    for (const path of outputs) expect(existsSync(join(root, path))).toBe(false);
    for (const path of keep) expect(existsSync(join(root, path)), path).toBe(true);
    expect(clean(root, { all: true })).toEqual([]);
  });

  it("skips symlinks and refuses unknown arguments before deleting anything", () => {
    seed(root, ["saved/.cache/item", "saved/package.json", "saved/dist/file", "reports/item"]);
    mkdirSync(join(root, "apps"));
    for (const path of ["apps/linked", "node_modules", "screenshots"]) {
      symlinkSync(join(root, "saved"), join(root, path), "junction");
    }
    expect(invoke(root, "--dryrun").status).toBe(1);
    expect(clean(root, { all: true })).toEqual(["reports"]);
    expect(existsSync(join(root, "saved/.cache/item"))).toBe(true);
    expect(existsSync(join(root, "saved/dist/file"))).toBe(true);
  });

  it("stops before deleting tracked content", () => {
    seed(root, ["reports/local", "screenshots/baseline.png"]);
    execFileSync("git", ["add", "-f", "screenshots/baseline.png"], { cwd: root });
    expect(() => clean(root, { all: true })).toThrow(/tracked/);
    expect(existsSync(join(root, "reports/local"))).toBe(true);
    expect(existsSync(join(root, "screenshots/baseline.png"))).toBe(true);
  });
});
