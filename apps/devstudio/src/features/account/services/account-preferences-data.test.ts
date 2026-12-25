import { describe, expect, it, vi } from "vitest";

import { validAccountPreference } from "./account-preferences-data";

vi.mock("@internal/lib/services/account-preferences", () => ({
  readAccountPreferenceRows: vi.fn(),
}));

describe("account appearance preferences", () => {
  it("accepts bounded job activity without notification copy", () => {
    const state = { read: ["abc123"], until: 0, updatedAt: 123 };
    expect(validAccountPreference("activity:studio", state)).toBe(true);
    expect(validAccountPreference("activity:studio", { ...state, message: "private" })).toBe(false);
    expect(
      validAccountPreference("activity:studio", { ...state, read: new Array(101).fill("a") }),
    ).toBe(false);
  });
  it("accepts listed effects and resets, refusing unknown keys or arbitrary values", () => {
    expect(validAccountPreference("theme:radius", "circle")).toBe(true);
    expect(validAccountPreference("theme:animation", "elastic")).toBe(true);
    expect(validAccountPreference("theme:radius", "huge")).toBe(false);
    expect(validAccountPreference("theme:effect-glow-blur", "8px")).toBe(true);
    expect(validAccountPreference("theme:effect-glow-blur", null)).toBe(true);
    expect(validAccountPreference("theme:effect-glow-blur", "8%")).toBe(false);
    expect(validAccountPreference("theme:effect-new", null)).toBe(false);
    expect(validAccountPreference("theme:effect-motion-easing", "var(--unknown)")).toBe(false);
  });
});
