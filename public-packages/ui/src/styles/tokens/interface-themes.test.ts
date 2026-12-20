import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { compile } from "@tailwindcss/node";
import { JSDOM } from "jsdom";

import {
  appearanceOptions,
  interfaceThemePresets,
  isAppearanceValue,
  themeOptions,
} from "../../theme/model/appearance";

describe("interface themes", () => {
  it("appends the two shared themes without changing the legacy picker", () => {
    expect(themeOptions.theme).toEqual(["platform", "studio"]);
    expect(appearanceOptions.theme[0]).toBe("platform");
    expect(appearanceOptions.theme.slice(16, 18)).toEqual(["winter", "royal-indigo"]);
    expect(new Set(appearanceOptions.theme).size).toBe(appearanceOptions.theme.length);
    expect(isAppearanceValue("brand", "indigo")).toBe(true);
    expect(isAppearanceValue("brand", "royal-indigo")).toBe(false);
  });

  it("supplies a complete preset for every theme without selecting a brand or mode", () => {
    expect(Object.keys(interfaceThemePresets).sort()).toEqual([...appearanceOptions.theme].sort());
    for (const theme of ["winter", "royal-indigo"] as const) {
      expect(isAppearanceValue("theme", theme)).toBe(true);
      const preset = interfaceThemePresets[theme];
      expect(preset).toMatchObject(interfaceThemePresets.platform);
      expect(preset).not.toHaveProperty("brand");
      expect(preset).not.toHaveProperty("mode");
    }
  });

  it("loads the distinct surface, foreground, focus and status roles through foundation.css", async () => {
    const entry = resolve(import.meta.dirname, "../foundation.css");
    const css = await compile(await readFile(entry, "utf8"), {
      base: dirname(entry),
      onDependency() {},
    });
    const { window } = new JSDOM(`<style>${css.build([])}</style><main></main>`);
    const scope = window.document.querySelector("main")!;
    const token = (name: string) =>
      window.getComputedStyle(scope).getPropertyValue(`--${name}`).trim();
    scope.dataset.theme = "royal-indigo";
    scope.dataset.mode = "light";
    expect(token("popover")).toBe("#fffaff");
    expect(token("secondary")).toBe("#f1ebfc");
    expect(token("ring")).toBe("#6b47d1");
    expect(token("primary-foreground")).toBe("#ffffff");
    expect(token("status-success")).toBe("#009966");
    scope.dataset.mode = "dark";
    expect(token("destructive-foreground")).toBe("#291419");
    expect(token("ring")).toBe("#bba3fd");
    expect(token("popover")).toBe("#281f3b");
    expect(token("secondary")).toBe("#322348");
    expect(token("selection-box-surface")).toBe("#092f29");
    expect(token("media-scrim")).toBe("#110b22ed");
    scope.dataset.theme = "winter";
    expect(token("accent-foreground")).toBe("#e4c89a");
    expect(token("status-success")).toBe("#00d492");
    scope.dataset.mode = "light";
    expect(token("hero-scrim-strong")).toBe("#f6eddff7");
    expect(token("hero-scrim-clear")).toBe("#f6eddf00");
    const palettes = new Set<string>();
    for (const theme of ["amarena", "riviera", "canopy", "kiln"]) {
      scope.dataset.theme = theme;
      expect(isAppearanceValue("theme", theme)).toBe(true);
      for (const mode of ["light", "dark"]) {
        scope.dataset.mode = mode;
        expect(token("bg-rgb")).toMatch(/^\d+ \d+ \d+$/);
        expect(token("accent-rgb")).not.toBe(token("bg-rgb"));
        expect(token("site-display-family")).toBeTruthy();
        palettes.add(token("bg-rgb"));
      }
    }
    expect(palettes.size).toBe(8);
    window.close();
  });
});
