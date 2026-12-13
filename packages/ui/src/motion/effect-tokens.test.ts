import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { effectGroups, effectOptions } from "@shared/config/theme";

const file = resolve(import.meta.dirname, "../../../theme/src/tokens/effects/index.css");

function levels(css: string) {
  const blocks = new Map<string, Map<string, string>>();
  for (const [, selector, body] of css.matchAll(/(^[^{}/*]+)\{([^}]*)\}/gm)) {
    if (!selector || !body) continue;

    const level = /effect-intensity="(\w+)"/.exec(selector)?.[1];
    if (!level && !selector.includes(":root")) continue;
    const key = level ?? "root";
    const map = blocks.get(key) ?? new Map<string, string>();
    for (const [, name, value] of body.matchAll(/(--effect-[\w-]+):\s*([^;]+);/g)) {
      if (!name || !value) continue;
      map.set(name, value.trim());
    }
    blocks.set(key, map);
  }
  return blocks;
}

/** Custom properties each theme preset sets, keyed by `data-x` or `data-x=value`. */
function presetsByAttribute(css: string) {
  const presets = new Map<string, Set<string>>();
  for (const [, selector = "", body = ""] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const names = [...body.matchAll(/(--[\w-]+):/g)].map(([, name]) => name ?? "");
    for (const [, attr, value] of selector.matchAll(/\[(data-[\w-]+)(?:="([\w-]+)")?\]/g)) {
      const key = value ? `${attr}=${value}` : `${attr}`;
      presets.set(key, new Set([...(presets.get(key) ?? []), ...names]));
    }
  }
  return presets;
}

/** [attribute value, custom property] pairs a recipe reads in rules keyed on that attribute. */
function recipeReads(css: string, attr: string, prefix: string) {
  const reads: [string, string][] = [];
  for (const [, selector = "", body = ""] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const used = [...body.matchAll(new RegExp(`var\\((--(?:${prefix})-[\\w-]+)`, "g"))];
    for (const [, value = ""] of selector.matchAll(
      new RegExp(`\\[${attr}(?:="([\\w-]+)")?\\]`, "g"),
    )) {
      for (const [, name = ""] of used) reads.push([value, name]);
    }
  }
  return reads;
}

describe("shared effect tokens", async () => {
  // Inspect the source rules before Tailwind nests color-mix fallbacks in @supports.
  const index = await readFile(file, "utf8");
  const imports = Array.from(index.matchAll(/@import "(.+?)";/g), ([, path = ""]) =>
    readFile(resolve(dirname(file), path), "utf8"),
  );
  const effects = (await Promise.all(imports)).join("\n");
  const blocks = levels(effects);
  const balanced = blocks.get("balanced") ?? new Map<string, string>();

  it("makes Balanced the default on :root", () => {
    // The derived colour and accessibility switches are independent of numeric presets.
    const root = [...(blocks.get("root")?.keys() ?? [])];
    expect(root.filter((name) => !/allow|multiplier/.test(name))).toEqual([
      "--effect-ambient-shadow-color",
    ]);
    expect(balanced.get("--effect-glow-opacity")).toBe("40%");
  });

  it("gives every level the same numeric tokens", () => {
    const numeric = [...balanced.keys()].filter((name) => !/color|start|end/.test(name));
    for (const level of ["none", "subtle", "expressive"]) {
      expect([...(blocks.get(level)?.keys() ?? [])].sort()).toEqual([...numeric].sort());
    }
  });

  it("exposes each showcase token as a scoped data attribute", async () => {
    const names = effectGroups.flatMap(([, keys]) => keys);
    expect([...names].sort()).toEqual(Object.keys(effectOptions).sort());
    const motion = await readFile(
      resolve(import.meta.dirname, "../../../theme/src/tokens/motion.css"),
      "utf8",
    );
    const combined = effects + motion;
    const presets = presetsByAttribute(combined);
    expect(new Set(names).size).toBe(46);
    for (const name of names) {
      const property = `--${name}`;
      const attr = `data-${name}`;
      expect(balanced.has(property) || blocks.get("root")?.has(property), property).toBe(true);
      if (name.startsWith("effect-allow-")) {
        for (const value of ["0", "1"]) {
          expect(presets.get(`${attr}=${value}`), attr).toContain(property);
        }
      } else {
        expect(presets.get(attr), attr).toContain(property);
        expect(combined).toMatch(new RegExp(`${property}:\\s*attr\\(\\s*${attr}\\s`));
      }
    }
  });

  it("follows the Figma intensity values", () => {
    const pick = (name: string) =>
      ["none", "subtle", "balanced", "expressive"].map((level) => blocks.get(level)?.get(name));
    expect(pick("--effect-glow-blur")).toEqual(["0px", "8px", "20px", "38px"]);
    expect(pick("--effect-ambient-shadow-y")).toEqual(["0px", "6px", "20px", "28px"]);
    expect(pick("--effect-glass-opacity")).toEqual(["0%", "20%", "30%", "45%"]);
    expect(pick("--effect-pattern-opacity")).toEqual(["0%", "15%", "32%", "50%"]);
  });

  it("follows the Figma motion, scroll, spring and mask values", () => {
    const pick = (name: string) =>
      ["none", "subtle", "balanced", "expressive"].map((level) => blocks.get(level)?.get(name));
    expect(pick("--effect-motion-stagger")).toEqual(["0ms", "40ms", "80ms", "120ms"]);
    expect(pick("--effect-motion-tilt")).toEqual(["0deg", "3deg", "8deg", "12deg"]);
    expect(pick("--effect-reveal-distance")).toEqual(["0px", "12px", "24px", "40px"]);
    expect(pick("--effect-spring-damping")).toEqual(["22", "28", "22", "14"]);
    expect(pick("--effect-mask-feather")).toEqual(["0%", "20%", "35%", "55%"]);
  });

  it("scales the border and material recipes with intensity", () => {
    const pick = (name: string) =>
      ["none", "subtle", "balanced", "expressive"].map((level) => blocks.get(level)?.get(name));
    expect(pick("--effect-beam-duration")).toEqual(["4s", "6s", "4s", "3s"]);
    expect(pick("--effect-beam-track-opacity")).toEqual(["0%", "10%", "18%", "24%"]);
    expect(pick("--effect-reflective-opacity")).toEqual(["0%", "55%", "100%", "100%"]);
    expect(pick("--effect-shine-easing")).toEqual(new Array(4).fill("var(--ease-out-expo)"));
    expect(balanced.get("--effect-shine-color")).toBe("var(--primary-foreground)");
  });

  it("turns motion off for reduced motion", () => {
    const reduced = /prefers-reduced-motion: reduce\)\s*\{\s*:root\s*\{([^}]*)\}/.exec(
      effects,
    )?.[1];
    expect(reduced).toContain("--effect-allow-motion: 0");
    expect(reduced).toContain("--effect-duration-multiplier: 0");
  });

  it("uses semantic colour aliases, never raw colours", () => {
    expect(balanced.get("--effect-glow-color")).toBe("var(--primary)");
    expect(balanced.get("--effect-glass-color")).toBe("var(--card)");
    expect([...balanced.values()].some((value) => value.startsWith("#"))).toBe(false);
  });

  it("applies ambient shadow opacity once across the three elevation recipes", () => {
    const color = blocks.get("root")?.get("--effect-ambient-shadow-color");
    expect(color).toContain("var(--foreground) var(--effect-ambient-shadow-opacity)");
    for (const elevation of ["ambient", "directional", "inset"]) {
      const rule = effects.split(`[data-elevation="${elevation}"] {`)[1]?.split("}")[0];
      expect(rule).toContain("var(--effect-ambient-shadow-color)");
      expect(rule).not.toContain("--effect-ambient-shadow-opacity");
    }
  });

  it("draws every recipe from shared effect tokens", async () => {
    const background = resolve(import.meta.dirname, "../layout/background/background.css");
    const recipes = [
      [file, effects],
      [background, await readFile(background, "utf8")],
    ] as const;
    for (const [recipe, css] of recipes) {
      const used = css.matchAll(
        /var\((--(?:effect|floating-glass|button-glow|shimmer|background-(?:effect|image|pattern)|recipe|lighting|mask|marquee|text-gradient|crossfade)-[\w-]+)/g,
      );
      for (const [, name] of used) {
        // A recipe may own its animated custom properties (registered with @property).
        if (css.includes(`@property ${name}`)) continue;
        expect(effects, `${recipe} uses ${name}`).toContain(`${name}:`);
      }
    }
  });

  it("gives every data-attribute effect the preset values its recipe reads", () => {
    const presets = presetsByAttribute(effects);
    const sources = [
      ["data-background-effect", "background-effect|background-pattern"],
      ["data-background-image", "background-image"],
      ["data-motion", "button-glow"],
      ["data-lighting", "lighting"],
      ["data-mask", "mask"],
      ["data-marquee", "marquee"],
      ["data-text-effect", "text-gradient|recipe"],
      ["data-transition-effect", "crossfade|recipe"],
      ["data-hover", "recipe"],
      ["data-pointer", "recipe"],
      ["data-reveal", "recipe"],
    ] as const;
    for (const [attr, prefix] of sources) {
      const reads = recipeReads(effects, attr, prefix);
      expect(reads.length, `Effects read presets for ${attr}`).toBeGreaterThan(0);
      for (const [value, name] of reads) {
        const declared = [...(presets.get(attr) ?? []), ...(presets.get(`${attr}=${value}`) ?? [])];
        expect(declared, `${attr}="${value}" sets ${name}`).toContain(name);
      }
    }
  });
});
