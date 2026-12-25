// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";

import { type AppearanceRestore, applyDocumentTheme } from "./apply-theme";

const root = () => document.documentElement;

describe("applyDocumentTheme", () => {
  afterEach(() => {
    for (const { name } of [...root().attributes]) root().removeAttribute(name);
  });

  it("leaves mode and accent to a host that manages them itself", () => {
    root().classList.add("dark");
    root().dataset.accent = "host";

    applyDocumentTheme(root(), { preferences: { spacing: "spacious" } }, {});

    expect(root().classList.contains("dark")).toBe(true);
    expect(root().dataset.mode).toBeUndefined();
    expect(root().dataset.accent).toBe("host");
    expect(root().dataset.spacing).toBe("spacious");
  });

  it("writes a chosen effect as a style variable and removes it with the choice", () => {
    const restore: AppearanceRestore = {};
    applyDocumentTheme(root(), { preferences: { "effect-glow-blur": "20px" } }, restore);
    expect(root().style.getPropertyValue("--effect-glow-blur")).toBe("20px");

    applyDocumentTheme(root(), { preferences: {} }, restore);

    expect(root().style.getPropertyValue("--effect-glow-blur")).toBe("");
  });

  it("keeps the page's brand until the viewer chooses one", () => {
    const restore: AppearanceRestore = {};
    const apply = (brand?: string) =>
      applyDocumentTheme(
        root(),
        { preferences: brand ? { brand } : {}, theme: "platform" },
        restore,
      );
    root().dataset.brand = "cyan";

    apply();
    expect(root().dataset.brand).toBe("cyan");
    apply("copper");
    expect(root().dataset.brand).toBe("copper");
    apply();
    expect(root().dataset.brand).toBe("cyan");
  });

  it("removes an attribute again when the choice is gone", () => {
    const restore: AppearanceRestore = {};
    applyDocumentTheme(root(), { preferences: { radius: "pill" }, theme: "platform" }, restore);
    expect(root().dataset.radius).toBe("pill");

    applyDocumentTheme(root(), { preferences: {}, theme: "platform" }, restore);

    expect(root().dataset.radius).toBeUndefined();
    expect(root().dataset.theme).toBe("platform");
  });

  it.each(["emerald", "burgundy", "graphite", "copper", "aurora", "cyan"])(
    "lets the %s brand replace the theme when the host asks",
    (brand) => {
      root().dataset.accent = "host";

      applyDocumentTheme(
        root(),
        { brandReplacesTheme: true, preferences: { brand }, theme: "royal-indigo" },
        {},
      );

      expect(root().dataset.brand).toBe(brand);
      expect(root().dataset.theme).toBeUndefined();
      expect(root().dataset.accent).toBe("host");
    },
  );

  it("keeps a chosen theme next to the chosen brand", () => {
    applyDocumentTheme(
      root(),
      {
        brandReplacesTheme: true,
        preferences: { brand: "copper", theme: "winter" },
        theme: "royal-indigo",
      },
      {},
    );

    expect(root().dataset.theme).toBe("winter");
    expect(root().dataset.brand).toBe("copper");
  });

  it("brings the page's own theme back when the replacing brand is removed", () => {
    const restore: AppearanceRestore = {};
    root().dataset.theme = "royal-indigo";
    applyDocumentTheme(
      root(),
      { brandReplacesTheme: true, preferences: { brand: "copper" } },
      restore,
    );
    expect(root().dataset.theme).toBeUndefined();

    applyDocumentTheme(root(), { brandReplacesTheme: true, preferences: {} }, restore);

    expect(root().dataset.theme).toBe("royal-indigo");
    expect(root().dataset.brand).toBeUndefined();
  });
});
