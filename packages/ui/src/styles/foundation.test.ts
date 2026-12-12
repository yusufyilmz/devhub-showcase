import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { compile } from "@tailwindcss/node";

const packages = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");

describe("UI foundation entry points", () => {
  it("keeps dark utilities out of a light scope nested in a dark page", async () => {
    const entry = resolve(packages, "ui/src/styles/foundation.css");
    const compiler = await compile(await readFile(entry, "utf8"), {
      base: dirname(entry),
      onDependency() {},
    });
    const selector = compiler.build(["dark:block"]).match(/\.dark\\:block([^{]+?)\s*\{/)?.[1];
    expect(selector).toBeTruthy();

    const { JSDOM } = await import("jsdom");
    const { document } = new JSDOM(`<html class="dark" data-theme="dark"><body>
      <p id="page"></p>
      <div data-theme="light" id="preview"><p id="light"></p>
        <div data-theme="dark" class="dark" id="scope"></div>
      </div>
    </body></html>`).window;
    const matches = (id: string) => document.getElementById(id)?.matches(selector as string);

    expect(matches("page")).toBe(true);
    expect(matches("preview")).toBe(false);
    expect(matches("light")).toBe(false);
  });

  for (const workspace of ["ui_old", "ui"]) {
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
      // Direct CSS consumers must resolve at the same scope as inline Tailwind utilities.
      for (const [attribute, token, sizes] of [
        ["shadow", "shadow", ["xs", "sm", "md", "lg", "xl", "2xl"]],
        ["radius", "radius", ["xs", "sm", "md", "lg", "xl", "2xl"]],
        ["scale", "text", ["xs", "sm", "body", "base", "lg", "item", "xl", "2xl", "3xl"]],
      ] as const) {
        const block = output.split(`[data-${attribute}] {`)[1]?.split("}")[0];
        for (const size of sizes) {
          expect(block, `scoped --${token}-${size}`).toContain(`--${token}-${size}:`);
        }
      }
      expect(output).toMatch(/\[data-animation="none"\]\s*\{[^}]*--anim-ease: linear;/);
    });
  }
});
