import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const file = resolve(import.meta.dirname, "../../../theme/src/tokens/effects.css");

function levels(css: string) {
  const blocks = new Map<string, Map<string, string>>();
  for (const [, selector, body] of css.matchAll(/(^[^{}/*]+)\{([^}]*)\}/gm)) {
    if (!selector || !body) continue;

    const level = /effect-intensity="(\w+)"/.exec(selector)?.[1] ?? "root";
    const map = blocks.get(level) ?? new Map<string, string>();
    for (const [, name, value] of body.matchAll(/(--effect-[\w-]+):\s*([^;]+);/g)) {
      if (!name || !value) continue;
      map.set(name, value.trim());
    }
    blocks.set(level, map);
  }
  return blocks;
}

describe("shared effect tokens", async () => {
  const blocks = levels(await readFile(file, "utf8"));
  const balanced = blocks.get("balanced") ?? new Map<string, string>();

  it("makes Balanced the default on :root", () => {
    // Only the motion accessibility switches live on a bare :root; intensity values do not.
    const root = [...(blocks.get("root")?.keys() ?? [])];
    expect(root.every((name) => /allow|multiplier/.test(name))).toBe(true);
    expect(balanced.get("--effect-glow-opacity")).toBe("40%");
  });

  it("gives every level the same numeric tokens", () => {
    const numeric = [...balanced.keys()].filter((name) => !/color|start|end/.test(name));
    for (const level of ["none", "subtle", "expressive"]) {
      expect([...(blocks.get(level)?.keys() ?? [])].sort()).toEqual([...numeric].sort());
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

  it("turns motion off for reduced motion", async () => {
    const css = await readFile(file, "utf8");
    const reduced = /prefers-reduced-motion: reduce\)\s*\{\s*:root\s*\{([^}]*)\}/.exec(css)?.[1];
    expect(reduced).toContain("--effect-allow-motion: 0");
    expect(reduced).toContain("--effect-duration-multiplier: 0");
  });

  it("uses semantic colour aliases, never raw colours", () => {
    expect(balanced.get("--effect-glow-color")).toBe("var(--primary)");
    expect(balanced.get("--effect-glass-color")).toBe("var(--card)");
    expect([...balanced.values()].some((value) => value.startsWith("#"))).toBe(false);
  });
});
