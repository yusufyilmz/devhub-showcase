import { describe, expect, it } from "vitest";

import { defaultAccountPreferences, defaultStorePresentation } from "./defaults";
import { isAccountPreferences, isStorePresentation } from "./guards";

describe("marketplace presentation and preferences", () => {
  it("starts with a supported store layout", () => {
    expect(isStorePresentation(defaultStorePresentation)).toBe(true);
    expect(isStorePresentation({ accent: "teal", layout: "grid" })).toBe(true);
    expect(
      isStorePresentation({
        accent: "indigo",
        layout: "classic",
        theme: { appearance: { palette: "copper" } },
      }),
    ).toBe(true);
    expect(isStorePresentation({ accent: "red", layout: "grid" })).toBe(false);
    expect(isStorePresentation({ accent: "teal", injected: true, layout: "grid" })).toBe(false);
  });

  it("keeps account preferences separate from storefront presentation", () => {
    expect(isAccountPreferences(defaultAccountPreferences)).toBe(true);
    expect(isAccountPreferences({ ...defaultAccountPreferences, appearance: "dark" })).toBe(true);
    expect(isAccountPreferences({ ...defaultAccountPreferences, locale: "fr" })).toBe(false);
    expect(isAccountPreferences({ ...defaultAccountPreferences, draft_presentation: {} })).toBe(
      false,
    );
  });
});
