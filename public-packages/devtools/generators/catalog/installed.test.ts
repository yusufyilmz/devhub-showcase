import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../../agents/skills/fixture.ts";

const begin = "<!-- BEGIN:component-catalog -->";
const end = "<!-- END:component-catalog -->";
const installed = "node_modules/@example/widgets";
const rows = [
  "### Actions",
  "",
  "| Button | Costs $& | [Entry](src/button/index.ts) | [Default](http://localhost:6006/?path=/story/button--default) | [Figma](https://example.com/button) | [Guide](../../docs/guide.md) | [Jump](#actions) |",
].join("\n");

function client() {
  const f = project();
  f.write("package.json", JSON.stringify({ name: "shop" }));
  f.write("pnpm-workspace.yaml", "packages: [.]\n");
  f.write("repo-cli.json", JSON.stringify({ uiPackage: "@example/widgets" }));
  const manifest = (extra: Record<string, unknown> = {}) =>
    f.write(
      `${installed}/package.json`,
      JSON.stringify({
        name: "@example/widgets",
        repository: {
          directory: "packages/widgets",
          url: "git+https://github.com/example/kit.git",
        },
        storybook: { url: "https://example.github.io/kit/" },
        version: "2.0.0",
        ...extra,
      }),
    );
  manifest();
  f.write(
    `${installed}/CATALOG.md`,
    `# Widgets\n\nMaintainers only.\n\n${begin}\n\n${rows}\n\n${end}\n`,
  );
  const run = (script: string, ...args: string[]) =>
    spawnSync(
      process.execPath,
      [join(import.meta.dirname, script), "--root", f.root, "--ui", ...args],
      { cwd: f.root, encoding: "utf8" },
    );
  return {
    ...f,
    check: () => run("../../checks/check-catalogs.ts"),
    generate: () => run("cli.ts"),
    manifest,
    read: () => readFileSync(join(f.root, "UI-CATALOG.md"), "utf8"),
  };
}

describe("installed UI catalogs", () => {
  it("creates a catalog with links that work outside the source repository", ({
    onTestFinished,
  }) => {
    const f = client();
    onTestFinished(f.cleanup);
    const result = f.generate();
    expect(result.status, result.stderr).toBe(0);
    const catalog = f.read();
    expect(catalog).toContain("`@example/widgets@2.0.0`");
    // The rows start at h3, so the file needs an h2 to keep heading levels in order.
    expect(catalog).toContain(`# @example/widgets catalog\n\n## Component index\n\n${begin}`);
    expect(catalog).not.toContain("Maintainers only");
    expect(catalog).toContain("Costs $& |");
    for (const link of [
      "[Entry](https://github.com/example/kit/blob/HEAD/packages/widgets/src/button/index.ts)",
      "[Default](https://example.github.io/kit/?path=/story/button--default)",
      "[Figma](https://example.com/button)",
      "[Guide](https://github.com/example/kit/blob/HEAD/docs/guide.md)",
      "[Jump](#actions)",
    ])
      expect(catalog).toContain(link);
    expect(existsSync(join(f.root, "CATALOG.md"))).toBe(false);
    expect(f.check().status).toBe(0);
  });

  it("refreshes only the marked block and reports a stale one", ({ onTestFinished }) => {
    const f = client();
    onTestFinished(f.cleanup);
    f.write("UI-CATALOG.md", `# Shop\n\nBefore.\n\n${begin}\nold\n${end}\n\nAfter.\n`);
    const stale = f.check();
    expect(stale.status).toBe(1);
    expect(stale.stderr).toContain("UI-CATALOG.md");
    expect(stale.stderr).toContain("pnpm generate:catalogs --ui");
    expect(f.read()).toContain("\nold\n");
    expect(f.generate().status).toBe(0);
    expect(f.read()).toMatch(/^# Shop\n\nBefore\.\n\n<!-- BEGIN/);
    expect(f.read()).toMatch(/END:component-catalog -->\n\nAfter\.\n$/);
    expect(f.read()).not.toContain("\nold\n");
    f.manifest({ version: "2.1.0" });
    expect(f.check().status).toBe(1);
  });

  it.each(["# Handwritten\n", `${end}\n${begin}\n`, `${begin}\n${end}\n${begin}\n${end}\n`])(
    "leaves a file without one valid marker pair unchanged: %j",
    (content) => {
      const f = client();
      try {
        f.write("UI-CATALOG.md", content);
        const result = f.generate();
        expect(result.status).toBe(2);
        expect(result.stderr).toContain(begin);
        expect(f.read()).toBe(content);
      } finally {
        f.cleanup();
      }
    },
  );

  it("explains a missing package or a release without a catalog", ({ onTestFinished }) => {
    const f = client();
    onTestFinished(f.cleanup);
    rmSync(join(f.root, installed, "CATALOG.md"));
    expect(f.generate().stderr).toContain("@example/widgets@2.0.0 does not include");
    rmSync(join(f.root, installed), { recursive: true });
    const missing = f.generate();
    expect(missing.status).toBe(2);
    expect(missing.stderr).toContain("Install @example/widgets");
    expect(existsSync(join(f.root, "UI-CATALOG.md"))).toBe(false);
  });
});

describe("skill catalogs", () => {
  it("refreshes and checks an installed skill's catalog without flags", ({ onTestFinished }) => {
    const f = client();
    onTestFinished(f.cleanup);
    const file = ".agents/skills/using-mystudio-services/references/CATALOG.md";
    const block = (body: string) =>
      `<!-- BEGIN:service-catalog -->\n\n${body}\n\n<!-- END:service-catalog -->\n`;
    f.write("node_modules/@mystudio/services/package.json", '{"version":"1.2.0"}');
    f.write("node_modules/@mystudio/services/CATALOG.md", block("## HTTP"));
    const run = (...args: string[]) =>
      spawnSync(
        process.execPath,
        [join(import.meta.dirname, "cli.ts"), "--root", f.root, ...args],
        {
          cwd: f.root,
          encoding: "utf8",
        },
      );
    expect(run().status).toBe(0);
    expect(existsSync(join(f.root, file))).toBe(false);
    f.write(file, block("old"));
    const stale = run("--check");
    expect(stale.status).toBe(1);
    expect(stale.stderr).toContain(file);
    expect(run().status).toBe(0);
    expect(readFileSync(join(f.root, file), "utf8")).toContain("`@mystudio/services@1.2.0`");
    expect(run("--check").status).toBe(0);
  });
});
