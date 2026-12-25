import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { describe, expect, it, type TestContext } from "vitest";

import { checkExports } from "../../shared/exports.ts";
import { generateExports } from "./generate.ts";

function workspace(
  { onTestFinished }: Pick<TestContext, "onTestFinished">,
  config: object,
  files: string[],
) {
  const root = mkdtempSync(join(tmpdir(), "generate-exports-"));
  onTestFinished(() => rmSync(root, { force: true, recursive: true }));
  const write = (file: string, content = "") => {
    const target = join(root, file);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
  };
  write("pnpm-workspace.yaml", "packages: [packages/*]\n");
  write("packages/demo/package.json", JSON.stringify({ name: "demo", version: "1.0.0" }));
  write("packages/demo/exports.config.json", JSON.stringify(config));
  for (const file of files) write(`packages/demo/src/${file}`);
  const manifest = () =>
    JSON.parse(readFileSync(join(root, "packages/demo/package.json"), "utf8")) as {
      exports: object;
      publishConfig: { exports: object };
      version: string;
    };
  return { manifest, root, write };
}

describe("generate exports", () => {
  it("names folders by their last segment and keeps the path in nested groups", (context) => {
    const { manifest, root } = workspace(context, { nested: ["sections"] }, [
      "seo/index.ts",
      "actions/button/index.tsx",
      "sections/career/index.ts",
      "actions/button/parts/index.ts",
      "actions/__mocks__/index.ts",
      "actions/notes/readme.ts",
    ]);
    generateExports({ root });
    expect(manifest().exports).toEqual({
      "./button": "./src/actions/button/index.tsx",
      "./sections/career": "./src/sections/career/index.ts",
      "./seo": "./src/seo/index.ts",
    });
    expect(manifest().publishConfig.exports).toEqual({
      "./button": "./dist/actions/button/index.js",
      "./sections/career": "./dist/sections/career/index.js",
      "./seo": "./dist/seo/index.js",
    });
    expect(manifest().version).toBe("1.0.0");
  });

  it("exports explicitly selected deep folders without exposing private siblings", (context) => {
    const { manifest, root } = workspace(context, { publicFolders: ["theme/controls/mode"] }, [
      "theme/controls/mode/index.ts",
      "theme/controls/private/index.ts",
    ]);
    generateExports({ root });
    expect(manifest().exports).toEqual({
      "./theme/controls/mode": "./src/theme/controls/mode/index.ts",
    });
  });

  it("adds listed exports, leaves out skipped folders and maps styles and declarations", (context) => {
    const { manifest, root } = workspace(
      context,
      {
        exports: {
          "./sheet": "./src/overlays/Sheet.tsx",
          "./tokens.css": { default: "./src/tokens.css", types: "./src/css.d.ts" },
        },
        skip: ["section/frame"],
      },
      ["section/frame/index.ts", "overlays/Sheet.tsx", "css.d.ts", "tokens.css"],
    );
    generateExports({ root });
    expect(manifest().publishConfig.exports).toEqual({
      "./sheet": "./dist/overlays/Sheet.js",
      "./tokens.css": { default: "./dist/tokens.css", types: "./dist/css.d.ts" },
    });
    // Resolvers take the first match, so types must stay ahead of default.
    const source = JSON.stringify(manifest().exports);
    const published = JSON.stringify(manifest().publishConfig.exports);
    expect(source).toContain('{"types":"./src/css.d.ts","default":');
    expect(published).toContain('{"types":"./dist/css.d.ts","default":');
  });

  it("writes declaration paths when publishTypes is set", (context) => {
    const { manifest, root } = workspace(context, { publishTypes: true }, ["auth/index.ts"]);
    generateExports({ root });
    expect(manifest().publishConfig.exports).toEqual({
      "./auth": { default: "./dist/auth/index.js", types: "./dist/auth/index.d.ts" },
    });
  });

  it("rejects name clashes, stale skips and unknown settings without writing", (context) => {
    const files = ["a/button/index.ts", "b/button/index.ts"];
    const clash = workspace(context, {}, files);
    expect(() => generateExports({ root: clash.root })).toThrow(/\.\/button.*a\/button.*b\/button/);
    expect(clash.manifest().exports).toBeUndefined();
    const listed = workspace(context, { exports: { "./button": "./src/x.ts" } }, [
      "a/button/index.ts",
      "x.ts",
    ]);
    expect(() => generateExports({ root: listed.root })).toThrow(/\.\/button/);
    const skip = workspace(context, { skip: ["a/gone"] }, ["a/button/index.ts"]);
    expect(() => generateExports({ root: skip.root })).toThrow(/a\/gone/);
    const typo = workspace(context, { skipped: [] }, ["a/button/index.ts"]);
    expect(() => generateExports({ root: typo.root })).toThrow(/skipped/);
  });

  it("reports added and removed names, and check mode does not write", async (context) => {
    const { manifest, root, write } = workspace(context, {}, ["a/button/index.ts"]);
    const stale = { added: ["./button"], changed: true, name: "demo", removed: [] };
    expect(generateExports({ check: true, root })).toEqual([stale]);
    expect(manifest().exports).toBeUndefined();
    generateExports({ root });
    expect(generateExports({ root })[0]?.changed).toBe(false);
    expect((await checkExports(root))[0]?.errors).toEqual([]);
    write("packages/demo/src/a/card/index.ts");
    expect((await checkExports(root))[0]?.errors.join()).toContain("generate exports");
  });
});
