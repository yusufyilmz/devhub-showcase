import { describe, expect, it } from "vitest";

import { cleanThemePreferences } from "./themePreferences";

describe("cleanThemePreferences", () => {
  it("keeps listed effect values and rejects arbitrary CSS and invalid units", () => {
    const saved = {
      "effect-allow-motion": "0",
      "effect-glow-blur": "8px",
      "effect-intensity": "expressive",
      "effect-spring-stiffness": "180",
    };
    expect(
      cleanThemePreferences({
        ...saved,
        "effect-allow-parallax": true,
        "effect-glass-opacity": "20px",
        "effect-glow-color": "url(example)",
      }),
    ).toEqual(saved);
  });

  it("maps retired shadow presets to the four supported levels", () => {
    expect(cleanThemePreferences({ shadow: "subtle" })).toEqual({ shadow: "soft" });
    expect(cleanThemePreferences({ shadow: "deep" })).toEqual({ shadow: "strong" });
  });

  it("keeps supported shadow levels and drops unknown ones", () => {
    expect(cleanThemePreferences({ shadow: "medium" })).toEqual({ shadow: "medium" });
    expect(cleanThemePreferences({ shadow: "dramatic" })).toEqual({});
  });

  it("applies aliases for every preference key, not only spacing", () => {
    expect(cleanThemePreferences({ radius: "none", spacing: "cozy" })).toEqual({
      radius: "square",
      spacing: "spacious",
    });
  });
});
