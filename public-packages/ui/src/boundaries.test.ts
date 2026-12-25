import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { matchesGlob, relative, resolve } from "node:path";

import { describe, expect, it } from "vitest";

import manifest from "../package.json";

// dependency-cruiser cannot read this workspace's TypeScript version,
// so the boundary lives here.
const root = resolve(import.meta.dirname, "..");

const exportTargets = Object.values(manifest.exports).flatMap((entry) =>
  typeof entry === "string" ? [entry] : Object.values(entry),
);

const workspaceScope = /^@(?:internal|shared|mystudio)\//;

const imports = /(?:from\s+|import\s*\(\s*|import\s+|@import\s+)["']([^"']+)["']/g;

const excludedPackagePaths = [
  "src/**",
  "dist/**/{assets,story-helpers,__mocks__,__fixtures__,__test-utils__,__storybook__}/**",
  "dist/**/*.{examples,fixtures,figma,stories,test,spec,mock,mocks}.*",
  "dist/**/*.figma.*",
  "dist/**/{story-*,testing}.*",
];

async function sources() {
  const names = await readdir(resolve(root, "src"), {
    recursive: true,
  });

  return names.filter((name) => /\.(tsx?|css)$/.test(name));
}

describe("UI package boundaries", () => {
  it("imports no other workspace or app code", async () => {
    const violations: string[] = [];

    for (const name of await sources()) {
      const file = resolve(root, "src", name);
      const source = await readFile(file, "utf8");

      for (const [, specifier = ""] of source.matchAll(imports)) {
        const forbidden = workspaceScope.test(specifier)
          ? specifier !== manifest.name && !specifier.startsWith(`${manifest.name}/`)
          : specifier.startsWith("@/") ||
            (specifier.startsWith(".") &&
              relative(root, resolve(file, "..", specifier)).startsWith(".."));

        if (forbidden) {
          violations.push(`${name}: ${specifier}`);
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("declares no workspace dependencies except the devtools test harness", () => {
    for (const group of [
      "dependencies",
      "devDependencies",
      "peerDependencies",
      "optionalDependencies",
    ] as const) {
      const entries: Record<string, string> =
        group in manifest ? manifest[group as "dependencies" | "devDependencies"] : {};

      const violations = Object.entries(entries).filter(
        ([name, version]) =>
          !(group === "devDependencies" && name === "@mystudio/devtools") &&
          (workspaceScope.test(name) || /^(workspace|link|file):/.test(version)),
      );

      expect(violations).toEqual([]);
    }
  });

  it("lists each category once in the component catalog", async () => {
    const catalog = await readFile(
      resolve(root, "../../.agents/skills/using-mystudio-ui/references/CATALOG.md"),
      "utf8",
    );

    const [, componentIndex = ""] = catalog.split("\n## Component index\n");

    // Ignore example headings inside fenced code blocks.
    const headings = componentIndex.replace(/^```[\s\S]*?^```$/gm, "").match(/^### .+$/gm) ?? [];

    expect(catalog).toContain("\n## Component index\n");
    expect(headings).toContain("### Actions");
    expect(new Set(headings).size).toBe(headings.length);
  });

  it("exports files that exist", () => {
    const missing = exportTargets.filter((target) => !existsSync(resolve(root, target)));

    expect(missing).toEqual([]);
  });

  it.skip("uses exact source paths and exposed property names in Code Connect", async () => {
    // macOS can resolve incorrect casing locally even when
    // the GitHub link will fail.
    const names = await sources();

    const paths = new Set(names.map((name) => `public-packages/ui/src/${name}`));

    const violations: string[] = [];

    for (const name of names.filter((file) => /\.figma(?:\.helpers)?\.ts$/.test(file))) {
      const code = await readFile(resolve(root, "src", name), "utf8");

      if (name.endsWith(".figma.ts")) {
        const source = /^\/\/ source=(.+)$/m.exec(code)?.[1]?.trim();

        if (!source || !paths.has(source)) {
          violations.push(`${name}: invalid source path: ${source ?? "missing"}`);
        }
      }

      // Figma property definition IDs are not valid
      // Code Connect lookup names.
      for (const [lookup] of code.matchAll(/\bget\w+\(\s*"[^"\n]+#\d+:\d+"/g)) {
        violations.push(`${name}: invalid property lookup: ${lookup}`);
      }
    }

    expect(violations).toEqual([]);
  });

  it("packs every export without app assets, stories or test helpers", async () => {
    const output = execFileSync("pnpm", ["pack", "--dry-run", "--json"], {
      cwd: root,
      encoding: "utf8",
    });

    const { files }: { files: { path: string }[] } = JSON.parse(output);

    const paths = new Set(files.map(({ path }) => `./${path}`));

    const compiled = exportTargets.map((target) =>
      target.replace("./src/", "./dist/").replace(/(?<!\.d)\.tsx?$/, ".js"),
    );

    const published = Object.values(manifest.publishConfig.exports).flatMap((entry) =>
      typeof entry === "string" ? [entry] : Object.values(entry),
    );

    expect(published).toEqual(compiled);

    const missingExports = published.filter((target) => !paths.has(target));

    expect(missingExports).toEqual([]);

    const extensionless: string[] = [];

    for (const { path } of files) {
      if (!/\.(?:js|d\.ts)$/.test(path)) {
        continue;
      }

      const source = await readFile(resolve(root, path), "utf8");

      for (const [, ref = ""] of source.matchAll(imports)) {
        if (ref.startsWith(".") && !/\.(?:css|js|json)$/.test(ref)) {
          extensionless.push(`${path}: ${ref}`);
        }
      }
    }

    expect(extensionless).toEqual([]);

    const excludedFiles = files
      .map(({ path }) => path)
      .filter((path) => excludedPackagePaths.some((glob) => matchesGlob(path, glob)))
      .sort();

    expect(excludedFiles).toEqual([]);
  }, 60_000);
});
