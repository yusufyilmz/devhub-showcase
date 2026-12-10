// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const tokens = resolve(dirname(fileURLToPath(import.meta.url)), "../../../../theme/src/tokens");
const rules = ["primitives.css", "platform.css", "palettes.css"].flatMap((file) => {
  const css = readFileSync(resolve(tokens, file), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector = "", body = ""]) => ({
    declarations: [...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(
      ([, name = "", value = ""]) => [name, value.trim()] as const,
    ),
    // A leading @import would otherwise be read as part of the first selector.
    selector: selector.split(";").at(-1)?.trim() ?? "",
  }));
});

/** The custom properties a themed root ends up with, in source order. */
function palette(mode: "dark" | "light", brand: string) {
  const root = document.documentElement;
  root.setAttribute("data-theme", mode);
  root.setAttribute("data-brand", brand);
  const values = new Map<string, string>();
  for (const rule of rules) {
    if (rule.selector.startsWith("@") || !root.matches(rule.selector)) continue;
    for (const [name, value] of rule.declarations) values.set(name, value);
  }
  const read = (name: string): string =>
    (values.get(name) ?? "").replace(/var\((--[\w-]+)\)/g, (_, inner: string) => read(inner));
  return (name: string) => read(name).toLowerCase();
}

function luminance(hex: string) {
  const channels = /^#([0-9a-f]{6})$/.exec(hex)?.[1];
  const triple = /^rgb\((\d+)[ ,]+(\d+)[ ,]+(\d+)\)$/.exec(hex);
  const values = channels
    ? [0, 2, 4].map((at) => Number.parseInt(channels.slice(at, at + 2), 16))
    : (triple?.slice(1).map(Number) ?? []);
  if (values.length !== 3) throw new Error(`Not an opaque colour: ${hex}`);
  return values.reduce((sum, channel, index) => {
    const value = channel / 255;
    const linear = value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    return sum + linear * ([0.2126, 0.7152, 0.0722][index] ?? 0);
  }, 0);
}

function contrast(a: string, b: string) {
  const values = [luminance(a), luminance(b)];
  return (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
}

/** Roles approved in the Figma reconciliation (UIV2-002). */
const approved = [
  { brand: "emerald", muted: "#0b765c", primary: "#0c6551" },
  { brand: "violet", muted: "#7d04e4", primary: "#7d04e4" },
  { brand: "slate", muted: "#52586f", primary: "#52586f" },
] as const;

describe("Reconciled palette roles", () => {
  for (const { brand, muted, primary } of approved) {
    it(`${brand} light uses the approved primary, ring and muted text`, () => {
      const role = palette("light", brand);
      expect(role("--primary")).toBe(primary);
      expect(role("--ring")).toBe(primary);
      expect(role("--muted-foreground")).toBe(muted);
      expect(role("--sidebar-primary")).toBe(primary);
      expect(role("--sidebar-ring")).toBe(primary);
      expect(contrast(role("--primary-foreground"), primary)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(muted, role("--background"))).toBeGreaterThanOrEqual(4.5);
      expect(contrast(primary, role("--background"))).toBeGreaterThanOrEqual(3);
    });
  }

  it("white uses the approved greys", () => {
    const light = palette("light", "white");
    expect(light("--muted-foreground")).toBe("#595959");
    expect(light("--ring")).toBe("#595959");
    expect(light("--sidebar-ring")).toBe("#595959");
    const dark = palette("dark", "white");
    expect(dark("--accent-foreground")).toBe("#151515");
    expect(contrast(dark("--accent-foreground"), dark("--accent"))).toBeGreaterThanOrEqual(4.5);
  });

  for (const brand of ["violet", "emerald", "sand", "slate"]) {
    it(`${brand} light keeps danger buttons readable without changing error text`, () => {
      const role = palette("light", brand);
      expect(
        contrast(role("--button-danger-text"), role("--button-danger-fill")),
      ).toBeGreaterThanOrEqual(4.5);
      expect(role("--destructive")).toBe("#ff5f53");
    });
  }
});
