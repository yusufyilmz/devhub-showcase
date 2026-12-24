import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { compile } from "@tailwindcss/node";

import { repoRoot } from "../../shared/repository/repository.ts";

describe("Studio styles", () => {
  it("emits document and browser defaults once in the Studio stylesheet", async () => {
    const entry = resolve(repoRoot, "apps/devstudio/src/styles/globals.css");
    const compiler = await compile(await readFile(entry, "utf8"), {
      base: dirname(entry),
      onDependency() {},
    });
    const output = compiler.build([]);

    expect(output).toContain("--portfolio-accent-dark");
    expect(output.match(/scroll-padding-top: 100px;/g)).toHaveLength(1);
    expect(output.match(/-moz-osx-font-smoothing: grayscale;/g)).toHaveLength(1);
  });
});
