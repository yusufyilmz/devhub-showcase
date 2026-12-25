import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { runCli } from "../testing/support/run-cli.ts";
import {
  findSymbol,
  getArtifactSection,
  searchCapabilities,
  searchCatalog,
  searchDesign,
  searchDocs,
  searchLedgers,
  searchSkills,
} from "./engine.ts";
import { countLookupTokens } from "./output.ts";

const cli = path.join(import.meta.dirname, "cli.ts");
let root: string;
function write(file: string, text: string) {
  const target = path.join(root, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
}

describe("native repository lookup and CLI", () => {
  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), "repository-lookup-"));
    write("packages/.DS_Store", "ignored non-directory");
    write("public-packages/ui/src/en.json", '{"label":"fictional"}');
    write("pnpm-workspace.yaml", "packages:\n  - packages/*\n  - public-packages/*\n");
    write(
      "public-packages/ui/package.json",
      JSON.stringify({
        exports: {
          ".": { types: "./src/index.ts" },
          "./*": "./src/*.ts",
          "./button": "./src/button.ts",
        },
        name: "@mystudio/ui",
        version: "1.2.3",
      }),
    );
    write(
      "public-packages/ui/src/button.ts",
      "throw new Error('MUST NEVER EXECUTE');\nexport const Button = 1;\nexport interface ButtonProps { label: string }\nexport default Button;",
    );
    write(
      "public-packages/ui/src/index.ts",
      "export * from './button.js';\nexport { Button as Action } from './button.js';\nexport { default as locale } from './en.json';\n",
    );
    write(
      "public-packages/ui/CATALOG.md",
      "# UI catalog\n\n## Controls\n\n| Component | Use | Import |\n| --- | --- | --- |\n| Button | Submit a form | @mystudio/ui/button |\n| Card | Group content | @mystudio/ui/card |\n",
    );
    write(
      "docs/architecture.md",
      "# Architecture\n\n## Storage\nUse private repositories for storage.\n\n### Conflicts\nPreserve revisions when retrying writes.\n",
    );
    write(
      ".agents/skills/build-ui/SKILL.md",
      "---\nname: build-ui\ndescription: Build reusable controls\n---\n# Build UI\n\n## Workflow\nRead the catalog before building controls.\n",
    );
    write("DESIGN.md", "# Design\n\n## Spacing\nUse 8px for compact controls.\n");
  });
  afterEach(() => fs.rmSync(root, { force: true, recursive: true }));

  it("discovers shared and internal packages without shadowing the active UI", () => {
    write("pnpm-workspace.yaml", "packages: [packages/*, public-packages/*]\n");
    for (const [dir, name] of [
      ["public-packages/devtools", "@mystudio/devtools"],
      ["public-packages/services", "@mystudio/services"],
    ] as const) {
      write(`${dir}/package.json`, JSON.stringify({ exports: "./index.ts", name }));
      write(`${dir}/index.ts`, "export const Fixture = 1;");
    }
    const { response } = findSymbol("Fixture", { root });
    expect(response.results.map((entry) => entry.package).sort()).toEqual([
      "@mystudio/devtools",
      "@mystudio/services",
    ]);
    expect(findSymbol("Button", { root }).response.results[0]?.package).toBe("@mystudio/ui");
  });

  it("keeps native lookups available when .ai contains only a usage README", () => {
    write(".agents/README.md", "# AI lookup guide\nUse native repository artifacts.\n");
    expect(findSymbol("Button", { root }).response.total).toBe(2);
    expect(searchDesign("compact controls", { root }).response.results[0]?.artifact).toBe(
      "DESIGN.md",
    );
    expect(searchCatalog("submit form", { root }).response.total).toBe(1);
  });

  it("reads generic arrows in TypeScript sources", () => {
    write(
      "public-packages/ui/src/storage.ts",
      "export const chatStorage = {\n  persistence: <T>(scope: { id: string }) => scope as T,\n};\n",
    );
    const manifest = JSON.parse(
      fs.readFileSync(path.join(root, "public-packages/ui/package.json"), "utf8"),
    ) as { exports: Record<string, string> };
    manifest.exports["./storage"] = "./src/storage.ts";
    write("public-packages/ui/package.json", JSON.stringify(manifest));
    expect(findSymbol("chatStorage", { root }).response.total).toBe(1);
  });
  it("reads native exports and relative barrels without executing modules", () => {
    const output = findSymbol("Button", { root });
    expect(output.response.total).toBe(2);
    expect(output.response.results[0]).toMatchObject({
      audience: "UI",
      package: "@mystudio/ui",
      versions: { "@mystudio/ui": "1.2.3" },
    });
    expect(findSymbol("Action", { root }).response.total).toBe(1);
    expect(
      findSymbol("ButtonProps", { root }).response.results.every(
        (record) => record.kind === "type",
      ),
    ).toBe(true);
    expect(findSymbol("default", { root }).response.total).toBe(1);
    expect(output.response.unresolved).toBeGreaterThan(0);
  });
  it("searches compact catalog rows with their original headers and retrieves them by id", () => {
    const output = searchCatalog("submit form", { root });
    expect(output.response.total).toBe(1);
    const record = output.response.results[0]!;
    expect(record.content).toContain("| Component | Use | Import |");
    expect(record.content).not.toContain("Group content");
    expect(getArtifactSection(record.id, { root }).response.results[0]).toEqual(record);
    expect(searchCapabilities("submit form", { root }).response.results[0]).toEqual(record);
  });
  it("includes package READMEs and nested guides in filtered lookup and ID retrieval", () => {
    write("public-packages/ui/README.md", "# Getting started\nUse the layout grid.");
    write("public-packages/ui/docs/layout/grid.md", "# Layout\n## Layout grid\nGrid spacing");
    write("docs/grid.md", "# Layout grid\nOther project guidance");
    const options = { package: "@mystudio/ui", root };
    const { results } = searchDocs("layout grid", options).response;
    expect(results.map((row) => row.artifact).sort()).toEqual([
      "public-packages/ui/README.md",
      "public-packages/ui/docs/layout/grid.md",
    ]);
    for (const row of results) {
      expect(getArtifactSection(row.id, options).response.results[0]?.package).toBe("@mystudio/ui");
    }
  });

  it("finds design inventories in the owning workspace and preserves package filters by ID", () => {
    write("pnpm-workspace.yaml", "packages:\n  - modules/*/*\n");
    const dir = "modules/base/widgets";
    write(`${dir}/package.json`, JSON.stringify({ name: "@example/widgets" }));
    const csv = `${dir}/docs/figma/families.csv`;
    write(csv, "record,figma_nodes,family\nfamily,15:90,Offer control\n");
    write(`${dir}/docs/figma/variants.json`, '[{"name":"Offer compact"}]');
    write("docs/designs/review.json", '[{"name":"Offer review"}]');
    write("docs/data/prices.json", '[{"name":"Offer price"}]');

    expect(searchLedgers("Offer", { root }).response.total).toBe(3);
    const options = { package: "@example/widgets", root };
    const { results } = searchLedgers("Offer", options).response;
    expect(results.map((row) => row.artifact).sort()).toEqual([
      csv,
      `${dir}/docs/figma/variants.json`,
    ]);
    for (const row of results) {
      expect(getArtifactSection(row.id, options).response.results[0]).toEqual(row);
    }
    expect(searchLedgers("Offer", { package: "@other/ui", root }).response.total).toBe(0);
  });

  it("supports skill discovery, nested doc prerequisites and native design", () => {
    expect(searchSkills("building controls", { root }).response.total).toBe(1);
    const output = searchDocs("revisions", { root });
    expect(output.response.results[0]?.constraints?.join("\n")).toContain("private repositories");
    expect(searchDesign("compact controls", { root }).response.results[0]?.artifact).toBe(
      "DESIGN.md",
    );
    write("docs/short.md", "A short document about retries.");
    expect(searchDocs("retries", { root }).response.total).toBe(1);
  });
  it("detects stale doc ids and cursors after edits or file additions", () => {
    write("docs/second.md", "# Storage\n\n## Storage\nOther storage facts.\n");
    const output = searchDocs("storage", { limit: 1, root });
    expect(output.response.hasMore).toBe(true);
    expect(
      searchDocs("storage", { cursor: output.response.cursor, root }).response.results,
    ).toHaveLength(1);
    const id =
      output.response.results.find((record) => record.artifact === "docs/architecture.md")?.id ??
      searchDocs("private repositories", { root }).response.results[0]!.id;
    write("docs/architecture.md", "# Architecture\n\n## Storage\nChanged storage facts.\n");
    expect(getArtifactSection(id, { root }).response.error?.code).toBe("invalid_section");
    expect(
      searchDocs("storage", { cursor: output.response.cursor, root }).response.error?.code,
    ).toBe("invalid_cursor");
  });
  it("rejects escaped symlinks in native docs and source files", () => {
    fs.symlinkSync("/etc/hosts", path.join(root, "docs/escape.md"));
    expect(searchDocs("localhost", { root }).response.error?.code).toBe("unsafe_path");
    fs.unlinkSync(path.join(root, "public-packages/ui/src/button.ts"));
    fs.symlinkSync("/etc/hosts", path.join(root, "public-packages/ui/src/button.ts"));
    expect(findSymbol("Button", { root }).response.error?.code).toBe("unsafe_path");
  });
  it("uses one command for matching sources, ids and bounded pages", async () => {
    write("docs/buttons.md", "## Button\nButton examples");
    write("DESIGN.md", "## Button\nButton dimensions");
    write(".agents/skills/button/SKILL.md", "# Button guide");
    write("docs/designs/components.json", '[{"name":"Button"}]');
    const cwd = path.join(root, "public-packages/ui");
    const run = (...args: string[]) => runCli(cli, args, { cwd });
    const result = await run("Button", "--max-tokens", "3000");
    expect(result.status, result.stderr).toBe(0);
    const response = JSON.parse(result.stdout);
    expect(response.sources).toMatchObject({
      capability: 1,
      catalog: 1,
      design: 1,
      docs: 1,
      figma: 1,
      skills: 1,
      symbol: 2,
    });
    expect(countLookupTokens(result.stdout)).toBe(response.accounting.tokens);
    const id = response.results[0].id;
    const full = JSON.parse((await run(id)).stdout);
    expect(full.results[0].id).toBe(id);
    const page = JSON.parse((await run("Button", "--limit", "1")).stdout);
    expect(page.hasMore).toBe(true);
    expect(
      JSON.parse((await run("Button", "--cursor", page.cursor)).stdout).results[0].id,
    ).not.toBe(id);
    expect((await run("catalog", "Button")).status).toBe(1);
  });
  it("works with a different namespace, nested workspace paths and no optional design artifacts", async () => {
    write("pnpm-workspace.yaml", "packages:\n  - modules/*/*\n");
    write(
      "modules/base/widgets/package.json",
      JSON.stringify({ exports: "./index.ts", name: "@example/widgets" }),
    );
    write("modules/base/widgets/index.ts", "export const Button=1;");
    write("modules/base/widgets/CATALOG.md", "## Button\nA widget");
    fs.unlinkSync(path.join(root, "DESIGN.md"));
    const result = await runCli(cli, ["Button", "--root", root]);
    expect(result.status, result.stderr).toBe(0);
    const response = JSON.parse(result.stdout);
    expect(response.sources).toMatchObject({ catalog: 1, design: 0, symbol: 1 });
    expect(response.results[0].import).toBe("@example/widgets");
  });
  it.each([false, true])("searches a standalone package or npm workspace (nested %s)", (nested) => {
    const dir = nested ? "modules/shop/" : "";
    fs.unlinkSync(path.join(root, "pnpm-workspace.yaml"));
    const project = path.join(root, "example");
    if (nested) write("example/package.json", JSON.stringify({ workspaces: ["modules/*"] }));
    write(`example/${dir}package.json`, JSON.stringify({ main: "./index.js", name: "shop" }));
    write(`example/${dir}index.js`, "export * from './bid.js';");
    write(`example/${dir}bid.js`, "export const Bid=1;");
    write("example/README.md", "# Bid\nOverview");
    const result = spawnSync(process.execPath, [cli, "Bid"], { cwd: project, encoding: "utf8" });
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout).sources).toMatchObject({ design: 0, docs: 1, symbol: 1 });
  });
  it("pipes --pretty output through jq and keeps the exit code", () => {
    write("bin/jq", '#!/bin/sh\necho "jq $*"\n/bin/cat\n');
    fs.chmodSync(path.join(root, "bin/jq"), 0o755);
    const run = (query: string) =>
      spawnSync(process.execPath, [cli, query, "--pretty", "--root", root], {
        encoding: "utf8",
        env: { ...process.env, PATH: path.join(root, "bin") },
      });
    const found = run("Button");
    expect(found.status, found.stderr).toBe(0);
    expect(found.stdout.startsWith("jq .\n{")).toBe(true);
    expect(run("absent").status).toBe(3);
  });
  it("indents --pretty output when jq is not installed", () => {
    const run = (...args: string[]) =>
      spawnSync(process.execPath, [cli, "Button", ...args, "--root", root], {
        encoding: "utf8",
        env: { ...process.env, PATH: path.join(root, "missing") },
      });
    const pretty = run("--pretty");
    expect(pretty.status, pretty.stderr).toBe(0);
    expect(pretty.stdout).toBe(`${JSON.stringify(JSON.parse(run().stdout), null, 2)}\n`);
    expect(pretty.stderr).toContain("jq not found");
  });
  it("uses documented CLI exit codes for syntax errors, no match and tiny budgets", async () => {
    const run = (...args: string[]) => runCli(cli, [...args, "--root", root]);
    expect((await run("absent")).status).toBe(3);
    expect((await run("storage", "--max-tokens", "1")).status).toBe(4);
    expect((await run("storage", "--limit", "0")).status).toBe(2);
    expect((await run("storage", "--format", "xml")).status).toBe(1);
  });
});
