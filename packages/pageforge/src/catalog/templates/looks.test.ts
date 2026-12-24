import { describe, expect, it } from "vitest";

import { pageForgeSiteAppearanceSchema } from "@internal/types/page";

import { pageForgeLookAppearance, pageForgeLookSchema, pageForgeLooks } from "./looks";

describe("PageForge looks", () => {
  it("maps every look to a brand that the site appearance schema accepts", () => {
    for (const { id } of pageForgeLooks) {
      const appearance = pageForgeLookAppearance(id);
      expect(pageForgeSiteAppearanceSchema.safeParse(appearance).success).toBe(true);
    }
  });

  it("accepts only the closed list of look ids", () => {
    expect(pageForgeLookSchema.safeParse("warm").success).toBe(true);
    expect(pageForgeLookSchema.safeParse("neon").success).toBe(false);
    expect(pageForgeLookSchema.safeParse("").success).toBe(false);
  });

  it("gives the five looks distinct brands", () => {
    const brands = pageForgeLooks.map(({ id }) => pageForgeLookAppearance(id)?.brand);
    expect(new Set(brands).size).toBe(pageForgeLooks.length);
  });
});
