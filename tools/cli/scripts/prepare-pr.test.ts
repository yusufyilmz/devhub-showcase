import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { type Preparation, preparePr } from "./prepare-pr.ts";

const scripts = JSON.parse(
  readFileSync(new URL("../../../package.json", import.meta.url), "utf8"),
).scripts;
const hook = readFileSync(new URL("../../../.husky/pre-commit", import.meta.url), "utf8");

function fixture(overrides: Partial<Preparation> = {}) {
  const commands: string[][] = [];
  const options: Preparation = {
    checkIndex: () => commands.push(["check-index"]),
    dirty: () => false,
    files: () => ["src/a b.ts", "src/b.ts"],
    run: (...args) => commands.push(args),
    ...overrides,
  };
  return { commands, options };
}

describe("PR preparation", () => {
  it("formats only selected files, regenerates and checks catalogs, without staging", () => {
    const { commands, options } = fixture();
    preparePr(options);
    expect(commands).toEqual([
      [
        "exec",
        "biome",
        "check",
        "--write",
        "--linter-enabled=false",
        "--no-errors-on-unmatched",
        "./src/a b.ts",
        "./src/b.ts",
      ],
      ["generate:catalogs"],
      ["check:catalogs"],
    ]);
  });

  it("refreshes catalogs even when there are no files to format", () => {
    const { commands, options } = fixture({ files: () => [] });
    preparePr(options);
    expect(commands).toEqual([["generate:catalogs"], ["check:catalogs"]]);
  });

  it("stops preparation if a tool fails", () => {
    const calls: string[] = [];
    const { options } = fixture({
      run: (command) => {
        calls.push(command);
        if (command === "generate:catalogs") throw new Error("generator failed");
      },
    });
    expect(() => preparePr(options)).toThrow("generator failed");
    expect(calls).toEqual(["exec", "generate:catalogs"]);
  });

  it("stops PR creation if preparation leaves uncommitted changes", () => {
    const { options, commands } = fixture({ dirty: () => true, requireClean: true });
    expect(() => preparePr(options)).toThrow(/commit/i);
    expect(commands.at(-1)).toEqual(["check:catalogs"]);
  });

  it("uses the staged snapshot when there are other edits", () => {
    const { options, commands } = fixture({ dirty: () => true, staged: true });
    preparePr(options);
    expect(commands).toEqual([["lint:staged"], ["check-index"]]);
  });

  it("does not commit freshly generated catalogs without review", () => {
    let calls = 0;
    const { options, commands } = fixture({ dirty: () => ++calls > 1, staged: true });
    expect(() => preparePr(options)).toThrow(/stage/i);
    expect(commands).toEqual([["lint:staged"], ["generate:catalogs"], ["check:catalogs"]]);
  });

  it("prepares before verification while keeping install and verification read-only for sources", () => {
    expect(scripts.prepare).toBe("husky");
    expect(scripts.check).toContain(
      "turbo run '//#check:static' --env-mode=loose && pnpm check:types",
    );
    expect(scripts.check).not.toContain("pnpm format &&");
    expect(scripts["pr:new"]).toContain(
      "pnpm pr:prepare --require-clean && pnpm verify && pnpm pr:push",
    );
    expect(scripts.precommit).toBe("pnpm pr:prepare --staged && pnpm check:secrets");
    expect(hook.trim()).toBe("pnpm precommit");
  });
});
