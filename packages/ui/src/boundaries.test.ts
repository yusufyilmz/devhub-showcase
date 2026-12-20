import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { relative, resolve } from "node:path";

import { describe, expect, it } from "vitest";

import manifest from "../package.json";

// dependency-cruiser cannot read this workspace's TypeScript version, so the boundary lives here.
const root = resolve(import.meta.dirname, "..");
const allowedShared = /^@shared\/ui(\/|$)/;
const imports = /(?:from\s+|import\s*\(\s*|import\s+|@import\s+)["']([^"']+)["']/g;

async function sources() {
  const names = await readdir(resolve(root, "src"), { recursive: true });
  return names.filter((name) => /\.(tsx?|css)$/.test(name));
}

describe("UI v2 package boundaries", () => {
  it("imports no other workspace or app code", async () => {
    const violations: string[] = [];
    for (const name of await sources()) {
      const file = resolve(root, "src", name);
      for (const [, specifier = ""] of (await readFile(file, "utf8")).matchAll(imports)) {
        const forbidden = specifier.startsWith("@shared/")
          ? !allowedShared.test(specifier)
          : specifier.startsWith("@/") ||
            (specifier.startsWith(".") &&
              relative(root, resolve(file, "..", specifier)).startsWith(".."));
        if (forbidden) violations.push(`${name}: ${specifier}`);
      }
    }
    expect(violations).toEqual([]);
  });

  it("declares zero workspace dependencies", () => {
    for (const group of [
      "dependencies",
      "devDependencies",
      "peerDependencies",
      "optionalDependencies",
    ] as const) {
      const entries: Record<string, string> =
        group in manifest ? manifest[group as "dependencies" | "devDependencies"] : {};
      expect(
        Object.entries(entries).filter(
          ([name, version]) =>
            name.startsWith("@shared/") || /^(workspace|link|file):/.test(version),
        ),
      ).toEqual([]);
    }
  });

  it("lists each category once in the component catalog", async () => {
    const catalog = await readFile(resolve(root, "CATALOG.md"), "utf8");
    const [componentIndex = ""] = catalog.split("\n## Generated package reference\n", 1);
    // The entry template shows an example heading inside a code fence.
    const headings = componentIndex.replace(/^```[\s\S]*?^```$/gm, "").match(/^### .+$/gm) ?? [];
    expect(componentIndex).toContain("\n## Component index\n");
    expect(headings).toContain("### Actions");
    expect(new Set(headings).size).toBe(headings.length);
  });

  it("exports files that exist", () => {
    const targets = Object.values(manifest.exports).map((entry) =>
      typeof entry === "string" ? entry : entry.default,
    );
    expect(targets.filter((target) => !existsSync(resolve(root, target)))).toEqual([]);
  });
});
