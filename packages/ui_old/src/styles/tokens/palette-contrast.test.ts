// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const tokens = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../../../../theme/src/tokens/color",
);
const rules = ["primitives.css", "platform.css", "palettes.css", "themes.css"].flatMap((file) => {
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
  root.setAttribute("data-mode", mode);
  root.removeAttribute("data-theme");
  root.removeAttribute("data-brand");
  root.setAttribute(
    brand === "studio" || brand === "platform" ? "data-theme" : "data-brand",
    brand,
  );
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

  it("leaves the field border to the contrast rule in base.css", () => {
    for (const mode of ["light", "dark"] as const) {
      for (const brand of ["white", "copper", "violet"]) {
        expect(palette(mode, brand)("--input")).toBe("");
      }
    }
  });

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

/** Light palettes that are not in Figma yet, corrected from their own 400 step (UIV2-002). */
const corrected = [
  ["gray", "#595959"],
  ["red", "#b6020c"],
  ["orange", "#ac2401"],
  ["yellow", "#924205"],
  ["moss", "#3c630a"],
  ["green", "#0c6731"],
  ["aqua", "#0c6367"],
  ["cyan", "#045b9c"],
  ["blue", "#033cf8"],
  ["indigo", "#5625f7"],
  ["magenta", "#9902b3"],
  ["pink", "#ae0169"],
] as const;

const surfaces = ["--background", "--card", "--muted"] as const;

describe("Corrected light palettes", () => {
  it.each(corrected)("%s keeps primary, muted text and focus readable", (brand, hex) => {
    const role = palette("light", brand);
    for (const name of ["--primary", "--ring", "--muted-foreground", "--sidebar-primary"]) {
      expect(role(name), name).toBe(hex);
    }
    expect(role("--sidebar-ring")).toBe(hex);
    expect(contrast(role("--primary-foreground"), hex)).toBeGreaterThanOrEqual(4.5);
    for (const surface of surfaces) {
      expect(contrast(hex, role(surface)), surface).toBeGreaterThanOrEqual(4.5);
    }
    expect(
      contrast(role("--button-danger-text"), role("--button-danger-fill")),
    ).toBeGreaterThanOrEqual(4.5);
    expect(role("--destructive")).toBe("#ff5f53");
  });

  it("studio keeps its primary and corrects muted text and focus", () => {
    const role = palette("light", "studio");
    for (const name of ["--muted-foreground", "--ring", "--sidebar-ring"]) {
      expect(role(name), name).toBe("#045b9c");
    }
    for (const surface of surfaces) {
      expect(contrast("#045b9c", role(surface)), surface).toBeGreaterThanOrEqual(4.5);
    }
    expect(role("--primary")).not.toBe("#045b9c");
  });
});

describe("Info colour pair", () => {
  it("keeps text on the info fill readable", () => {
    const role = palette("light", "white");
    expect(contrast(role("--info-foreground"), role("--info"))).toBeGreaterThanOrEqual(4.5);
  });
});
