import { describe, expect, it } from "vitest";

import { presetValues, resetThemeSetting } from "./theme-inheritance";

describe("Builder theme fields", () => {
  it("resets just one setting and keeps the original draft intact", () => {
    const local = { font: "mono", theme: "bloom", weight: "semibold" } as const;
    expect(presetValues(local).font).toBeDefined();
    expect(resetThemeSetting(local, "theme")).toEqual({ font: "mono", weight: "semibold" });
    expect(local.theme).toBe("bloom");
  });
});
