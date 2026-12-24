import { describe, expect, it, vi } from "vitest";

import { heroImageLimits } from "@internal/pageforge/portfolio/host";
import { createClient } from "@mystudio/services/auth/client";

import { uploadHeroImage } from "./upload-hero-image";

vi.mock("@mystudio/services/auth/client", () => ({ createClient: vi.fn() }));

describe("uploadHeroImage", () => {
  it("rejects wrong types and oversized files before reaching storage", async () => {
    const svg = new File(["<svg/>"], "hero.svg", { type: "image/svg+xml" });
    const large = new File([new Uint8Array(heroImageLimits.maxBytes + 1)], "hero.png", {
      type: "image/png",
    });

    await expect(uploadHeroImage(svg)).rejects.toThrow("Use a PNG, JPEG or WebP under 2 MB.");
    await expect(uploadHeroImage(large)).rejects.toThrow("Use a PNG, JPEG or WebP under 2 MB.");
    expect(createClient).not.toHaveBeenCalled();
  });
});
