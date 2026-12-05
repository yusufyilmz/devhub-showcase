import { describe, expect, it } from "vitest";

import { heroImageLimits, isAllowedHeroImage } from "./hero-image-upload";

describe("isAllowedHeroImage", () => {
  it("accepts PNG, JPEG and WebP up to the size limit", () => {
    for (const type of heroImageLimits.accept) {
      expect(isAllowedHeroImage({ size: 1024, type })).toBe(true);
    }
    expect(isAllowedHeroImage({ size: heroImageLimits.maxBytes, type: "image/png" })).toBe(true);
  });

  it("rejects other types and files over the limit", () => {
    expect(isAllowedHeroImage({ size: 1024, type: "image/gif" })).toBe(false);
    expect(isAllowedHeroImage({ size: 1024, type: "video/mp4" })).toBe(false);
    expect(isAllowedHeroImage({ size: heroImageLimits.maxBytes + 1, type: "image/jpeg" })).toBe(
      false,
    );
  });
});
