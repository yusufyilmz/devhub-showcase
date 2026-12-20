import { describe, expect, it } from "vitest";

import renderUiCatalogMarkers from "./ui-registry.ts";

describe("DevHub UI registry", () => {
  it("renders the supported section count and rejects divergent inventories", () => {
    const template = "<!-- registry:section-count -->";
    expect(renderUiCatalogMarkers(template, undefined, "@mydevstudio/ui")).toMatch(/^\d+$/);
    expect(() =>
      renderUiCatalogMarkers(
        template,
        { sections: {}, themes: { attributes: {}, portfolioAccents: [], presets: [] } },
        "@mydevstudio/ui",
      ),
    ).toThrow("UI registry section IDs differ");
  });
});
