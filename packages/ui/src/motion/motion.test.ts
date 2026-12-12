import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { compile } from "@tailwindcss/node";

import { motionDurations, motionEasings, resolveMotion } from "./index";

const source = resolve(import.meta.dirname, "..");
const theme = resolve(source, "../../theme/src/tokens");

const presets = [
  "fade",
  "reveal",
  "slide",
  "expand",
  "stagger",
  "press",
  "lift",
  "shimmer",
  "shine",
  "border-shimmer",
  "float",
  "pulse",
  "glow",
  "spin",
  "bounce",
  "ping",
  "wiggle",
].map((name) => `motion-${name}`);

async function build(candidates: string[]) {
  const entry = resolve(source, "styles/foundation.css");
  const compiler = await compile(await readFile(entry, "utf8"), {
    base: dirname(entry),
    onDependency() {},
  });
  return compiler.build(candidates);
}

describe("motion foundation", () => {
  it("mirrors the shared theme timing tokens", async () => {
    const css = await readFile(resolve(theme, "primitives.css"), "utf8");
    for (const [name, value] of Object.entries(motionDurations)) {
      expect(css).toContain(`--transition-${name}: ${value}ms;`);
    }
    expect(css).toContain(`--easing-standard: cubic-bezier(${motionEasings.standard.join(", ")})`);
    const appearance = await readFile(resolve(theme, "appearance.css"), "utf8");
    expect(appearance).toContain(`cubic-bezier(${motionEasings.emphasized.join(", ")})`);
  });

  it.each([
    [false, undefined, undefined, true, true],
    [false, "base", "smooth", true, true],
    [false, "none", "bouncy", false, true],
    [false, "smooth", "none", true, false],
    [true, "bouncy", "bouncy", false, false],
  ])(
    "resolves reduced=%s transition=%s animation=%s",
    (reducedMotion, transition, animation, transitions, decorative) => {
      expect(resolveMotion({ animation, reducedMotion, transition })).toEqual({
        decorative,
        transitions,
      });
    },
  );

  it("emits a preset only when a component asks for it", async () => {
    expect(await build([])).not.toContain(".motion-");
    const css = await build(presets);
    for (const preset of presets) expect(css).toContain(`.${preset}`);
  });

  it("switches motion off for preferences, reduced motion and disabled controls", async () => {
    const css = await build(presets);
    expect(css).toMatch(/\[data-transition="none"\]\s*\{\s*--motion-scale: 0/);
    expect(css).toMatch(/\[data-animation="none"\],\s*:disabled,\s*\[aria-disabled="true"\]/);
    expect(css).toMatch(/prefers-reduced-motion: reduce[\s\S]*--motion-scale: 0 !important/);
    expect(css).toContain("(hover: hover)");
    expect(css).toContain(":focus-visible");
  });

  it("uses distinct enter and exit animations so Radix can hold overlays through dismissal", async () => {
    const css = await build(["motion-modal-panel", "motion-modal-scrim", "motion-anchored"]);
    expect(css).toContain("animation-name: motion-modal-panel-in");
    expect(css).toContain("animation-name: motion-modal-panel-out");
    expect(css).toContain("animation-name: motion-modal-scrim-in");
    expect(css).toContain("animation-name: motion-modal-scrim-out");
    expect(css).toContain("var(--transition-base)");
    expect(css).toContain("var(--transition-fast)");
    expect(css).toContain("var(--radix-popper-transform-origin, center)");
    expect(css).toContain('data-state="closed"');
    expect(css).toContain('data-side="right"');
  });
});
