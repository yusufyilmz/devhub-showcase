import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { findSymbol, searchCatalog } from "../../lookup/engine.ts";
import { generateCatalogs } from "./catalogs.ts";

let root: string;
const cli = path.resolve(import.meta.dirname, "./cli.ts");
function write(file: string, value: string) {
  const target = path.join(root, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, value);
}
function read(file: string) {
  return fs.readFileSync(path.join(root, file), "utf8");
}
function manifest(name = "@shared/example", extra: Record<string, unknown> = {}) {
  return JSON.stringify({ exports: { ".": "./src/index.ts" }, name, version: "1.0.0", ...extra });
}

describe("workspace catalog generation", () => {
  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), "catalog-generator-"));
    write(
      "pnpm-workspace.yaml",
      "packages:\n  - packages/*\n  - tools/*\n  - apps/*\ncatalog:\n  example: 1.2.3\n",
    );
    write("packages/example/package.json", manifest());
    write(
      "packages/example/src/index.ts",
      "throw new Error('Do not execute project code');\nexport const Example = 1;\nexport interface ExampleOptions { name: string }\n",
    );
  });
  afterEach(() => fs.rmSync(root, { force: true, recursive: true }));
  it.each([false, true])(
    "generates portable catalogs without a pnpm workspace (nested %s)",
    (nested) => {
      fs.unlinkSync(path.join(root, "pnpm-workspace.yaml"));
      const prefix = nested ? "modules/widgets/" : "";
      if (nested) write("package.json", JSON.stringify({ workspaces: ["modules/*"] }));
      write(`${prefix}package.json`, JSON.stringify({ exports: "./index.js", name: "widgets" }));
      write(`${prefix}index.js`, "export const Card = 1;");
      generateCatalogs({ root });
      const catalog = read(`${prefix}CATALOG.md`);
      expect(catalog).toContain('npx --no-install devtools lookup "widgets" --package widgets');
      expect(catalog).toContain("[package.json](package.json)");
      expect(catalog).not.toContain("Card");
      expect(findSymbol("Card", { root }).response.results[0]?.import).toBe("widgets");
      expect(catalog).not.toMatch(/full CLI usage|\.agents\/README|pnpm-workspace/);
      expect(generateCatalogs({ check: true, root }).stale).toEqual([]);
    },
  );
  it("refreshes the default title and query after a package rename", () => {
    generateCatalogs({ root });
    write("packages/example/package.json", manifest("@internal/renamed"));
    generateCatalogs({ root });
    const output = read("packages/example/CATALOG.md");
    expect(output).toContain("# @internal/renamed catalog\n");
    expect(output).toContain('lookup "renamed" --package @internal/renamed');
  });
  it("does not adopt edits to generated output as guidance when a package has no guide", () => {
    generateCatalogs({ root });
    const file = "packages/example/CATALOG.md";
    const original = read(file);
    write(file, `${original}\nAccidental edit.\n`);
    expect(generateCatalogs({ check: true, root }).stale).toEqual(["packages/example"]);
    expect(read(file)).toContain("Accidental edit.");
    generateCatalogs({ root });
    expect(read(file)).toBe(original);
  });
  it("links to the CLI guide from nested tools and single-package catalog runs", () => {
    write("pnpm-workspace.yaml", "packages: [packages/*, tools/*, tools/group/*]\n");
    write("tools/group/core/package.json", manifest("@mystudio/devtools", { exports: null }));
    write("tools/group/core/README.md", "# CLI\n");
    generateCatalogs({ root });
    const guide = "tools/group/core/README.md#token-bounded-repository-lookup";
    expect(read("tools/group/core/CATALOG.md")).toContain(`(../../../${guide})`);
    expect(read("packages/example/CATALOG.md")).toContain(`(../../${guide})`);
    expect(generateCatalogs({ check: true, package: "@shared/example", root }).stale).toEqual([]);
  });
  it("keeps authored guidance and points to lookup and the manifest instead of copying tables", () => {
    write(
      "packages/example/CATALOG.md",
      "# Existing catalog\n\nRetain this ownership and privacy guidance.\n",
    );
    write(
      "packages/example/package.json",
      manifest("@shared/example", {
        dependencies: { example: "catalog:" },
        scripts: { test: "vitest run" },
      }),
    );
    const result = generateCatalogs({ root });
    expect(result.changed).toEqual(["packages/example"]);
    expect(read("packages/example/catalog.guide.md")).toContain(
      "Retain this ownership and privacy guidance.",
    );
    const catalog = read("packages/example/CATALOG.md");
    expect(catalog).toContain("Retain this ownership and privacy guidance.");
    expect(catalog).toContain('lookup "example" --package @shared/example');
    expect(catalog).toContain("[package.json](package.json)");
    expect(catalog).not.toMatch(/ExampleOptions|vitest run|1\.2\.3|Generated package reference/);
    expect(searchCatalog("privacy", { root }).response.total).toBe(1);
    expect(findSymbol("ExampleOptions", { root }).response.results[0]?.kind).toBe("type");
  });
  it("reads named workspace catalogs and rejects a missing entry", () => {
    write(
      "pnpm-workspace.yaml",
      `${read("pnpm-workspace.yaml")}catalogs:\n  legacy:\n    example: 0.9.0\n`,
    );
    write(
      "packages/example/package.json",
      manifest("@shared/example", { dependencies: { example: "catalog:legacy" } }),
    );
    generateCatalogs({ root });
    expect(read("packages/example/CATALOG.md")).not.toContain("0.9.0");
    write(
      "packages/example/package.json",
      manifest("@shared/example", { dependencies: { missing: "catalog:" } }),
    );
    expect(() => generateCatalogs({ root })).toThrow("Workspace catalog entry missing for missing");
  });
  it("discovers apps and tools from workspace patterns and respects exclusions", () => {
    write("apps/site/package.json", JSON.stringify({ name: "site", scripts: { dev: "next dev" } }));
    write(
      "tools/tool/package.json",
      manifest("@shared/tool", { exports: { "./config.json": "./config.json" } }),
    );
    write("tools/tool/config.json", "{}");
    write("apps/ignored/package.json", JSON.stringify({ name: "ignored" }));
    write(
      "pnpm-workspace.yaml",
      "packages:\n  - packages/*\n  - tools/*\n  - apps/*\n  - '!apps/ignored'\ncatalog:\n  example: 1.2.3\n",
    );
    expect(generateCatalogs({ root }).packages).toEqual([
      "site",
      "@shared/example",
      "@shared/tool",
    ]);
    const app = read("apps/site/CATALOG.md");
    expect(app).toContain('lookup "site" --package site');
    expect(app).not.toContain("exact export");
    expect(app).toContain("[package.json](package.json)");
    expect(fs.existsSync(path.join(root, "apps/ignored/CATALOG.md"))).toBe(false);
  });
  it("tracks guidance changes without rewriting catalogs for export or script changes", () => {
    generateCatalogs({ root });
    const file = path.join(root, "packages/example/CATALOG.md");
    const before = fs.statSync(file).mtimeMs;
    expect(generateCatalogs({ root }).changed).toEqual([]);
    expect(fs.statSync(file).mtimeMs).toBe(before);
    write("packages/example/src/index.ts", "export const Renamed = 2;\n");
    write(
      "packages/example/package.json",
      manifest("@shared/example", { scripts: { test: "new" } }),
    );
    expect(generateCatalogs({ check: true, root }).stale).toEqual([]);
    expect(findSymbol("Renamed", { root }).response.results[0]?.import).toBe("@shared/example");
    write("packages/example/catalog.guide.md", "# Examples\n\nUse the new API.\n");
    const contents = fs.readFileSync(file, "utf8");
    expect(generateCatalogs({ check: true, root }).stale).toEqual(["packages/example"]);
    expect(fs.readFileSync(file, "utf8")).toBe(contents);
    generateCatalogs({ root });
    expect(read("packages/example/CATALOG.md")).toContain("Use the new API.");
  });
  it("check mode does not create templates or catalogs for a new package", () => {
    expect(generateCatalogs({ check: true, root }).stale).toEqual(["packages/example"]);
    expect(fs.readdirSync(path.join(root, "packages/example")).sort()).toEqual([
      "package.json",
      "src",
    ]);
  });
  it("leaves private empty packages alone until they have content", () => {
    const name = "@example/future";
    const pkg = { files: [], name, private: true, version: "0.0.0" };
    write("packages/future/package.json", JSON.stringify(pkg));
    expect(generateCatalogs({ root }).packages).toEqual(["@shared/example"]);
    expect(generateCatalogs({ check: true, package: name, root }).stale).toEqual([]);
    expect(fs.readdirSync(path.join(root, "packages/future"))).toEqual(["package.json"]);

    write("packages/future/src/index.ts", "export const Example = 1;");
    expect(generateCatalogs({ check: true, root }).stale).toEqual(["packages/future"]);
  });
  it("filters by exact workspace package name and rejects unknown selections", () => {
    write("tools/tool/package.json", manifest("@shared/tool", { exports: null }));
    expect(generateCatalogs({ package: "@shared/tool", root }).packages).toEqual(["@shared/tool"]);
    expect(fs.existsSync(path.join(root, "packages/example/CATALOG.md"))).toBe(false);
    expect(() => generateCatalogs({ package: "missing", root })).toThrow(
      "Unknown workspace package",
    );
  });
  it("leaves conditional paths, wildcards and private entries in the manifest", () => {
    write(
      "packages/example/package.json",
      manifest("@shared/example", {
        exports: {
          ".": { import: "./src/index.ts", types: "./src/index.ts" },
          "./assets/*": "./assets/*.json",
          "./internal": null,
        },
      }),
    );
    generateCatalogs({ root });
    const catalog = read("packages/example/CATALOG.md");
    expect(catalog).toContain("[package.json](package.json)");
    expect(catalog).not.toMatch(/src\/index\.ts|assets\/\*|example\/internal/);
    expect(findSymbol("Example", { root }).response.results[0]?.import).toBe("@shared/example");
  });
  it("renders local guidance through the shared layout without writing a local template", () => {
    const guide = "---\nquery: button\n---\n\n# Controls\n\nUse {{name}} in examples.\n";
    write("packages/example/catalog.guide.md", guide);
    generateCatalogs({ root });
    const output = read("packages/example/CATALOG.md");
    expect(output.match(/^# Controls$/gm)).toHaveLength(1);
    expect(output).toContain('lookup "button"');
    expect(output).toContain("Use {{name}} in examples.");
    expect(output).not.toContain("## Generated package reference");
    expect(read("packages/example/catalog.guide.md")).toBe(guide);
    expect(generateCatalogs({ check: true, root }).stale).toEqual([]);
  });
  it("validates every guide before writing any package", () => {
    write("tools/tool/package.json", manifest("@shared/tool", { exports: null }));
    write("tools/tool/catalog.guide.md", "# Broken\n<!-- catalog:unknown -->\n");
    expect(() => generateCatalogs({ root })).toThrow("Unknown catalog marker");
    expect(fs.existsSync(path.join(root, "packages/example/CATALOG.md"))).toBe(false);
  });
  it("rejects a guide that names a missing export or source file", () => {
    write(
      "packages/example/catalog.guide.md",
      [
        "| `@shared/example` | `src/index.ts` |",
        "| `@shared/example/gone` | `src/gone.ts` |",
        "| `@shared/examples/other` | `src/` |",
      ].join("\n"),
    );
    for (const check of [false, true])
      expect(() => generateCatalogs({ check, root })).toThrow(
        "packages/example/catalog.guide.md names missing exports or files: @shared/example/gone, src/gone.ts",
      );
    expect(fs.existsSync(path.join(root, "packages/example/CATALOG.md"))).toBe(false);
  });
  it("accepts wildcard exports, patterns and fenced templates in a guide", () => {
    write(
      "packages/example/package.json",
      manifest("@shared/example", {
        exports: { ".": "./src/index.ts", "./assets/*": "./assets/*.json" },
      }),
    );
    write(
      "packages/example/catalog.guide.md",
      [
        "`@shared/example/assets/logo` `@shared/example/assets/*` `src/*.ts` `src/<name>.ts`",
        "",
        "```markdown",
        "| `@shared/example/name` | `src/name.ts` |",
        "```",
      ].join("\n"),
    );
    expect(generateCatalogs({ root }).changed).toEqual(["packages/example"]);
  });
  it("rejects a private export named as a public import", () => {
    write(
      "packages/example/package.json",
      manifest("@shared/example", { exports: { ".": "./src/index.ts", "./internal": null } }),
    );
    write("packages/example/catalog.guide.md", "`@shared/example/internal`");
    expect(() => generateCatalogs({ root })).toThrow("@shared/example/internal");
  });
  it("delegates custom markers to the project renderer", () => {
    write("packages/example/catalog.guide.md", "<!-- registry:section-count -->");
    expect(() => generateCatalogs({ root })).toThrow("No registry renderer");
    generateCatalogs({ renderRegistry: (_source, _data, owner) => `${owner} sections`, root });
    expect(read("packages/example/CATALOG.md")).toContain("@shared/example sections");
  });
  it("rejects symlinked output and unsafe workspace paths", () => {
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), "catalog-outside-"));
    try {
      const target = path.join(outside, "catalog.md");
      fs.writeFileSync(target, "keep");
      fs.symlinkSync(target, path.join(root, "packages/example/CATALOG.md"));
      expect(() => generateCatalogs({ root })).toThrow("Symlinked catalog");
      expect(fs.readFileSync(target, "utf8")).toBe("keep");
      write("pnpm-workspace.yaml", "packages:\n  - '../outside/*'\n");
      expect(() => generateCatalogs({ root })).toThrow("Unsafe workspace pattern");
    } finally {
      fs.rmSync(outside, { force: true, recursive: true });
    }
  });
  it("keeps the query example out of catalog search and symbol coverage", () => {
    write("tools/helper/package.json", manifest("@shared/helper"));
    write("tools/helper/src/index.ts", "export const ToolHelper = 1;\n");
    write("tools/helper/catalog.guide.md", "---\nquery: ToolHelper\n---\n\nUse for automation.\n");
    generateCatalogs({ package: "@shared/helper", root });
    expect(read("tools/helper/CATALOG.md")).toContain(
      'lookup "ToolHelper" --package @shared/helper',
    );
    const symbol = findSymbol("ToolHelper", { root }).response.results[0];
    expect(symbol?.artifact).toBe("tools/helper/src/index.ts");
    expect(symbol?.usage?.catalogs).toEqual([]);
    expect(symbol?.usage?.counts?.docs).toBe(0);
    expect(symbol?.usage?.hints).not.toContain("not listed in any CATALOG.md");
    expect(searchCatalog("ToolHelper", { package: "@shared/helper", root }).response.total).toBe(0);
    expect(searchCatalog("automation", { package: "@shared/helper", root }).response.total).toBe(1);
  });
  it("upgrades earlier generated output without a guide and stays stable", () => {
    write(
      "packages/example/CATALOG.md",
      '<!-- Generated catalog -->\n\n# Tools\n\n> **AI lookup guide:** run lookup "gadget".\n\nKeep this.\n\n## Generated package reference\n\n| Import |\n',
    );
    generateCatalogs({ root });
    const output = read("packages/example/CATALOG.md");
    expect(output).toContain("Keep this.");
    expect(output).toContain('lookup "gadget"');
    expect(output).not.toMatch(/AI lookup guide|Generated package reference|\| Import \|/);
    expect(generateCatalogs({ root }).changed).toEqual([]);
  });
  it("rejects broken output symlinks and missing generated-source templates", () => {
    const outside = path.join(os.tmpdir(), `catalog-missing-${path.basename(root)}.md`);
    const catalog = path.join(root, "packages/example/CATALOG.md");
    fs.symlinkSync(outside, catalog);
    expect(() => generateCatalogs({ root })).toThrow("Symlinked catalog");
    expect(fs.existsSync(outside)).toBe(false);
    fs.unlinkSync(catalog);
    generateCatalogs({ root });
    const before = read("packages/example/CATALOG.md");
    expect(fs.existsSync(path.join(root, "packages/example/catalog.guide.md"))).toBe(false);
    generateCatalogs({ root });
    expect(read("packages/example/CATALOG.md")).toBe(before);
  });
  it("scopes the lookup example to packages outside the shared scope", () => {
    write("packages/example/package.json", manifest("@vendor/example"));
    generateCatalogs({ root });
    expect(read("packages/example/CATALOG.md")).toContain("--package @vendor/example");
  });
  it("reports CLI failures distinctly and supports a selected package", () => {
    const run = (...args: string[]) =>
      spawnSync(process.execPath, [cli, "--root", root, ...args], { encoding: "utf8" });
    expect(run("--check").status).toBe(1);
    const generated = run("--package", "@shared/example");
    expect(generated.status, generated.stderr).toBe(0);
    expect(run("--check").status).toBe(0);
    expect(run("--package", "unknown").status).toBe(2);
    expect(run("--unknown").status).toBe(2);
  });
  it("supports short help and gives a scoped regeneration command for stale catalogs", () => {
    const run = (...args: string[]) =>
      spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });
    const help = run("-h");
    expect(help.status).toBe(0);
    expect(help.stdout).toContain("--check");

    const check = run("--check", `--root=${root}`, "--package=@shared/example");
    expect(check.status, check.stderr).toBe(1);
    expect(check.stderr).toContain("packages/example");
    expect(check.stderr).toContain("pnpm generate:catalogs --package=@shared/example");
    expect(check.stderr).toContain(root);
    expect(fs.existsSync(path.join(root, "packages/example/CATALOG.md"))).toBe(false);
  });
  it("writes a configured package catalog elsewhere with rebased links", () => {
    write(
      "repo-cli.json",
      JSON.stringify({ catalogOutputs: { "@shared/example": "UI-CATALOG.md" } }),
    );
    write(
      "packages/example/catalog.guide.md",
      "# Examples\n\n[Source](src/index.ts#L1), [docs](../../docs/a.md), [top](#examples) and [site](https://example.com/a).\n",
    );
    generateCatalogs({ root });
    const output = read("UI-CATALOG.md");
    expect(output).toContain("Edit packages/example/catalog.guide.md and regenerate.");
    expect(output).toContain("[Source](packages/example/src/index.ts#L1)");
    expect(output).toContain("[docs](docs/a.md)");
    expect(output).toContain("[top](#examples)");
    expect(output).toContain("[site](https://example.com/a)");
    expect(output).toContain("[package.json](packages/example/package.json)");
    expect(fs.existsSync(path.join(root, "packages/example/CATALOG.md"))).toBe(false);
    expect(generateCatalogs({ check: true, root }).stale).toEqual([]);
    const [match] = searchCatalog("Source", { root }).response.results;
    expect(match).toMatchObject({ artifact: "UI-CATALOG.md", package: "@shared/example" });
  });
  it.each(["../UI-CATALOG.md", "/tmp/UI-CATALOG.md", "package.json"])(
    "rejects the unsafe catalog output %s",
    (output) => {
      write("repo-cli.json", JSON.stringify({ catalogOutputs: { "@shared/example": output } }));
      expect(() => generateCatalogs({ root })).toThrow(/Unsafe/);
    },
  );
});
