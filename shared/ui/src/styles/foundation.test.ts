import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { compile } from "@tailwindcss/node";

const root = resolve(import.meta.dirname, "../..");
const resolveUI = createRequire(import.meta.url).resolve;

describe("UI foundation entry points", () => {
  it("keeps dark utilities out of a light scope nested in a dark page", async () => {
    const entry = resolve(root, "src/styles/foundation.css");
    const compiler = await compile(await readFile(entry, "utf8"), {
      base: dirname(entry),
      onDependency() {},
    });
    const selector = compiler.build(["dark:block"]).match(/\.dark\\:block([^{]+?)\s*\{/)?.[1];
    expect(selector).toBeTruthy();

    const { JSDOM } = await import("jsdom");
    const { document } = new JSDOM(`<html class="dark" data-mode="dark"><body>
      <p id="page"></p>
      <div data-mode="light" id="preview"><p id="light"></p>
        <div data-mode="dark" class="dark" id="scope"></div>
      </div>
    </body></html>`).window;
    const matches = (id: string) => document.getElementById(id)?.matches(selector as string);

    expect(matches("page")).toBe(true);
    expect(matches("preview")).toBe(false);
    expect(matches("light")).toBe(false);
  });

  it("exports the class merger and optional theme styles from UI", () => {
    for (const entry of [
      "cn",
      "tokens.css",
      "platform.css",
      "portfolio.css",
      "platform-rgb.css",
      "browser-base.css",
      "document.css",
    ]) {
      expect(resolveUI(`@mydevstudio/ui/${entry}`)).toContain(resolve(root, "src"));
    }
  });

  it("compiles the UI foundation with density and mode utilities", async () => {
    const entry = resolveUI("@mydevstudio/ui/foundation.css");
    const css = await readFile(entry, "utf8");
    const compiler = await compile(css, {
      base: dirname(entry),
      // The build runs once per public entry. No watch dependencies are needed.
      onDependency() {},
    });
    expect(compiler.sources).toContainEqual(
      expect.objectContaining({ base: dirname(entry), pattern: ".." }),
    );
    const output = compiler.build([
      "p-md",
      "rounded-lg",
      "shadow-xs",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "dark:block",
      "bg-primary",
      "border-status-success",
      "bg-status-neutral",
      "bg-status-error",
      "text-status-info-icon",
      "text-status-success-icon",
      "border-status-info",
      "font-sarabun",
    ]);

    expect(output).toContain("padding: var(--spacing-md)");
    expect(output).toContain("background-color: var(--primary)");
    expect(output).toContain("border-color: var(--status-success, var(--success))");
    expect(output).toContain("border-color: var(--status-info, var(--info))");
    expect(output).toContain("background-color: var(--status-neutral, var(--muted-foreground))");
    expect(output).toContain("background-color: var(--status-error, var(--destructive))");
    for (const role of ["info", "success"]) {
      const icon = output.split(`.text-status-${role}-icon {`)[1]?.split("}")[0];
      expect(icon).toContain(`var(--status-${role}, var(--${role}))`);
      expect(icon).toContain("var(--foreground)");
    }
    expect(output).toContain('[data-mode="dark"]');
    expect(output).toContain('[data-spacing="spacious"]');
    for (const [density, gutter] of [
      ["compact", "1rem"],
      ["comfortable", "1.25rem"],
      ["spacious", "1.5rem"],
    ]) {
      const scope = output.split(`[data-spacing="${density}"]`)[1]?.split("}")[0];
      expect(scope).toContain(`--spacing-section-gutter-compact: ${gutter};`);
    }
    // Every Scale choice sets one value, and text follows it.
    for (const [scale, factor] of [
      ["small", "0.875"],
      ["large", "1.125"],
      ["110", "1.1"],
    ])
      expect(output.split(`[data-scale="${scale}"] {`)[1]?.split("}")[0]?.trim()).toBe(
        `--scale-factor: ${factor};`,
      );
    expect(output.split("[data-scale] {")[1]?.split("}")[0]).toContain(
      "--text-scale: var(--scale-factor);",
    );
    expect(output).toMatch(
      /\[data-font="noto-sans-thai"\]\s*\{\s*--font-family: var\(--font-primary\);/,
    );
    expect(output).toMatch(
      /\[data-font="sarabun"\]\s*\{\s*--font-family: var\(--font-secondary\);/,
    );
    expect(output).toContain('--font-noto-sans-thai: "Noto Sans Thai Variable"');
    expect(output).toContain("font-family: var(--font-sarabun)");
    expect(output.match(/--clr-sand-100:/g)).toHaveLength(1);
    expect(output.match(/--shadow-md:/g)).toHaveLength(1);
    expect(output).not.toContain("scroll-padding-top: 100px;");
    expect(output).not.toContain("-moz-osx-font-smoothing: grayscale;");
    expect(output).toContain("--elevation-contrast: 1;");
    expect(output).toContain("--elevation-contrast: calc(0.5 / 0.12);");
    expect(output).toContain("--elevation-color: var(--clr-black);");
    expect(output).toContain(
      "--elevation-color: color-mix(in srgb, var(--primary) 32%, var(--clr-black));",
    );
    const compact = output.replace(/\s+/g, "");
    for (const opacity of [0.06, 0.075, 0.08, 0.12, 0.16, 0.2]) {
      const recipe = `rgb(from var(--elevation-color) r g b / calc(${opacity} * var(--shadow-level) * var(--elevation-contrast)))`;
      expect(compact).toContain(`var(--tw-shadow-color,${recipe.replace(/\s+/g, "")})`);
    }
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
});
