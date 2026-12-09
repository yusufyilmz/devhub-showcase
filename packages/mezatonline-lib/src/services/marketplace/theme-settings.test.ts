import { describe, expect, it } from "vitest";

import { sanitizeUiThemeSettings } from "./theme-settings";

describe("sanitizeUiThemeSettings", () => {
  it("keeps supported customizer fields", () => {
    expect(
      sanitizeUiThemeSettings({
        activeMode: "dark",
        appearance: { mouseCircle: true, palette: "copper", radius: "soft" },
        preferences: { shadow: "soft", spacing: "spacious" },
      }),
    ).toEqual({
      activeMode: "dark",
      appearance: { mouseCircle: true, palette: "copper", radius: "soft" },
      preferences: { shadow: "soft", spacing: "spacious" },
    });
  });

  it("drops unknown preference keys", () => {
    expect(
      sanitizeUiThemeSettings({
        preferences: { injected: "nope", spacing: "spacious" },
      }),
    ).toEqual({ preferences: { spacing: "spacious" } });
  });
});
