import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { beforeAll, describe, expect, it } from "vitest";

import tailwind from "@tailwindcss/postcss";
import postcss from "postcss";

const from = fileURLToPath(new URL("../app/styles/globals.css", import.meta.url));
const classes = "bg-brand-accent gap-md px-lg text-sm duration-theme max-w-theme max-w-lg w-sm";
const brands = ["indigo", "emerald", "burgundy", "graphite", "copper", "aurora", "studio", "cyan"];
const componentColors = [
  "--card",
  "--card-foreground",
  "--popover",
  "--popover-foreground",
  "--primary",
  "--primary-foreground",
  "--secondary",
  "--secondary-foreground",
  "--muted",
  "--muted-foreground",
  "--accent",
  "--accent-foreground",
  "--destructive",
  "--destructive-foreground",
  "--border",
  "--input",
  "--ring",
  "--sidebar",
  "--sidebar-foreground",
  "--sidebar-primary",
  "--sidebar-primary-foreground",
  "--sidebar-accent",
  "--sidebar-accent-foreground",
  "--sidebar-border",
  "--sidebar-ring",
];

describe("shared theme utilities", () => {
  let palettes;
  let utilities;

  beforeAll(async () => {
    const css = await readFile(from, "utf8");
    const result = await postcss([tailwind({ optimize: false })]).process(
      `${css}\n@source inline("${classes}");`,
      { from },
    );

    palettes = new Map();
    utilities = new Map();
    result.root.walkRules((rule) => {
      const brand = rule.selector.match(/(?:^|,)\s*\[data-brand="([\w-]+)"\]$/)?.[1];
      if (!brand && !/^\.[\w-]+$/.test(rule.selector)) return;

      const declarations = new Map();
      rule.walkDecls((declaration) => {
        declarations.set(declaration.prop, declaration.value);
      });
      if (brand) {
        palettes.set(brand, declarations);
      } else {
        utilities.set(rule.selector, declarations);
      }
    });
  });

  it.each(brands)("compiles a complete component palette for %s", (brand) => {
    const palette = palettes.get(brand);
    const missingColors = componentColors.filter((color) => !palette?.has(color));
    expect(missingColors).toEqual([]);
  });

  it.each([
    ["bg-brand-accent", "background-color", "var(--brand-accent)"],
    ["gap-md", "gap", "var(--space-md)"],
    ["px-lg", "padding-inline", "var(--space-lg)"],
    ["text-sm", "font-size", "calc(0.875rem * var(--text-scale))"],
    ["duration-theme", "transition-duration", "var(--transition-duration)"],
    ["max-w-theme", "max-width", "var(--container-width)"],
  ])("compiles %s against the active tokens", (utility, property, value) => {
    expect(utilities.get(`.${utility}`)?.get(property)).toBe(value);
  });

  it("keeps the container scale for named widths", () => {
    expect(utilities.get(".max-w-lg")?.get("max-width")).toBe("var(--container-lg)");
    expect(utilities.get(".w-sm")?.get("width")).toBe("var(--container-sm)");
  });

  it("keeps marketplace presentation out of the global stylesheet", () => {
    expect(utilities.has(".wordmark")).toBe(false);
  });
});
