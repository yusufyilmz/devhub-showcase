import { describe, expect, it } from "vitest";

import { cleanThemePreferences } from "./themePreferences";

describe("cleanThemePreferences", () => {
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
