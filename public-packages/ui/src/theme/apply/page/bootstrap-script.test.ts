// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { type ThemeBootstrapOptions, themeBootstrapScript } from "./bootstrap-script";

const root = () => document.documentElement;
const run = (options: Partial<ThemeBootstrapOptions> = {}) =>
  new Function(
    themeBootstrapScript({
      fallbackMode: "light",
      storageKey: "host:theme",
      version: 3,
      ...options,
    }),
  )();
const save = (key: string, version: number, themePreferences: Record<string, string>) =>
  localStorage.setItem(
    key,
    JSON.stringify({ state: { activeMode: "dark", themePreferences }, version }),
  );

describe("theme bootstrap script", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    for (const { name } of [...root().attributes]) root().removeAttribute(name);
    vi.unstubAllGlobals();
  });

  it("selects a saved portfolio theme by attribute and leaves its values to CSS", () => {
    run({ accountTheme: { themePreferences: { "portfolio-theme": "paper" } } });

    expect(root().dataset.portfolioTheme).toBe("paper");
    expect(root().style.cssText).not.toContain("--portfolio-");
  });

  it("reads only the storage key and version the host passes", () => {
    save("other:theme", 3, { spacing: "compact" });
    save("host:theme", 2, { spacing: "compact" });
    run();
    expect(root().dataset.mode).toBe("light");
    expect(root().dataset.spacing).toBeUndefined();

    save("host:theme", 3, { spacing: "cozy" });
    run();
    expect(root().dataset.mode).toBe("dark");
    expect(root().classList.contains("dark")).toBe(true);
    expect(root().dataset.spacing).toBe("spacious");
  });

  it("reads a retired name as its current one before the first paint", () => {
    save("host:theme", 3, { radius: "none", shadow: "deep" });

    run();

    expect(root().dataset.shadow).toBe("strong");
    expect(root().dataset.radius).toBe("square");
  });

  it("lets account values replace the ones saved in the browser", () => {
    save("host:theme", 3, { brand: "aqua", spacing: "compact" });

    run({ accountTheme: { activeMode: "system", themePreferences: { brand: "pink" } } });

    expect(root().dataset.mode).toBe("dark");
    expect(root().dataset.accent).toBe("pink");
    expect(root().dataset.spacing).toBe("compact");
  });

  it("records what it replaced so a reset can bring it back", () => {
    root().setAttribute("data-radius", "base");
    save("host:theme", 3, { radius: "pill" });

    run();

    expect(root().dataset.radius).toBe("pill");
    expect(JSON.parse(root().dataset.appearanceDefaults ?? "{}")).toEqual({ radius: "base" });
  });

  it("writes saved effects as style variables before paint", () => {
    save("host:theme", 3, { "effect-allow-motion": "0", "effect-glow-blur": "20px" });

    run();

    expect(root().style.getPropertyValue("--effect-glow-blur")).toBe("20px");
    expect(root().style.getPropertyValue("--effect-allow-motion")).toBe("");
  });

  it("records the page's brand before replacing it", () => {
    root().dataset.theme = "royal-indigo";
    root().dataset.brand = "cyan";
    save("host:theme", 3, { brand: "copper" });

    run();

    expect(root().dataset.brand).toBe("copper");
    expect(JSON.parse(root().dataset.appearanceDefaults ?? "{}")).toEqual({ brand: "cyan" });
  });

  it("drops the page's brand when the chosen one sets only the accent", () => {
    root().dataset.brand = "cyan";
    save("host:theme", 3, { brand: "copper" });

    run();

    expect(root().dataset.accent).toBe("copper");
    expect(root().dataset.brand).toBeUndefined();
  });

  it("still applies the fallback mode when storage is blocked", () => {
    vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });

    run({ fallbackMode: "dark" });

    expect(root().dataset.mode).toBe("dark");
  });

  it.each(["emerald", "burgundy", "graphite", "copper", "aurora", "cyan"])(
    "lets the %s brand replace the theme when the host asks",
    (brand) => {
      root().dataset.theme = "royal-indigo";
      root().dataset.accent = "host";
      save("host:theme", 3, { brand });

      run({ brandReplacesTheme: true });

      expect(root().dataset.brand).toBe(brand);
      expect(root().dataset.theme).toBeUndefined();
      expect(root().dataset.accent).toBe("host");
      expect(JSON.parse(root().dataset.appearanceDefaults ?? "{}").theme).toBe("royal-indigo");
    },
  );

  it("keeps a chosen theme next to the chosen brand", () => {
    root().dataset.theme = "royal-indigo";
    save("host:theme", 3, { brand: "copper", theme: "winter" });

    run({ brandReplacesTheme: true });

    expect(root().dataset.theme).toBe("winter");
    expect(root().dataset.brand).toBe("copper");
  });
});
