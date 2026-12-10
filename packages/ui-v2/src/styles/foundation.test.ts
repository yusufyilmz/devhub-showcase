import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { compile } from "@tailwindcss/node";

const packages = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");

describe("UI foundation entry points", () => {
  for (const workspace of ["ui", "ui-v2"]) {
    it(`compiles the public @shared/${workspace} foundation with density and mode utilities`, async () => {
      const manifest = resolve(packages, workspace, "package.json");
      const entry = createRequire(manifest).resolve(`@shared/${workspace}/foundation.css`);
      const css = await readFile(entry, "utf8");
      const compiler = await compile(css, {
        base: dirname(entry),
        // The build runs once per public entry. No watch dependencies are needed.
        onDependency() {},
      });
      const output = compiler.build([
        "p-md",
        "rounded-lg",
        "shadow-md",
        "dark:block",
        "bg-primary",
      ]);

      expect(output).toContain("padding: var(--spacing-md)");
      expect(output).toContain("background-color: var(--primary)");
      expect(output).toContain('[data-theme="dark"]');
      expect(output).toContain('[data-spacing="spacious"]');
      expect(output.match(/--clr-sand-100:/g)).toHaveLength(1);
      expect(output.match(/--shadow-md:/g)).toHaveLength(1);
      expect(output).toContain(
        "var(--tw-shadow-color, rgb(0 0 0 / calc(0.08 * var(--shadow-level))))",
      );
    });
  }
});
