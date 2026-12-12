import { describe, expect, it, vi } from "vitest";

import { validAccountPreference } from "./account-preferences-data";

vi.mock("@shared/lib/services/account-preferences", () => ({ readAccountPreferenceRows: vi.fn() }));

describe("account appearance preferences", () => {
  it("accepts listed effects and resets, refusing unknown keys or arbitrary values", () => {
    expect(validAccountPreference("theme:effect-glow-blur", "8px")).toBe(true);
    expect(validAccountPreference("theme:effect-glow-blur", null)).toBe(true);
    expect(validAccountPreference("theme:effect-glow-blur", "8%")).toBe(false);
    expect(validAccountPreference("theme:effect-new", null)).toBe(false);
    expect(validAccountPreference("theme:effect-motion-easing", "var(--unknown)")).toBe(false);
  });
});
