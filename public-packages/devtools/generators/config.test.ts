import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it, vi } from "vitest";

import generator from "./config.ts";

describe("private package generator", () => {
  it("adds a Turbo boundary tag beside the generated package manifest", () => {
    type Definition = { actions: { path: string; templateFile: string }[] };
    const setGenerator = vi.fn((_name: string, definition: Definition) => definition);
    const plop = { setGenerator, setHelper: vi.fn() };
    generator(plop as unknown as Parameters<typeof generator>[0]);
    const definition = setGenerator.mock.calls.find(([name]) => name === "create-package")?.[1];
    const manifest = definition?.actions.find(({ path }) => path.endsWith("/package.json"));
    const turbo = definition?.actions.find(({ path }) => path.endsWith("/turbo.json"));
    expect(turbo?.path).toBe(manifest?.path.replace("package.json", "turbo.json"));
    if (!turbo) throw new Error("Missing Turbo configuration");
    const contents = readFileSync(join(import.meta.dirname, turbo.templateFile), "utf8");
    expect(JSON.parse(contents)).toEqual({ extends: ["//"], tags: ["private"] });
  });
});
