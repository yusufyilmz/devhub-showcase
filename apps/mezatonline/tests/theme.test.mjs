import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { JSDOM } from "jsdom";

import { ThemeProvider } from "@/app/components/theme-provider";
import { appearanceBootScript } from "@/app/lib/appearance-boot";

const body = renderToStaticMarkup(createElement(ThemeProvider, null, "Auction"));
const page = `<!doctype html><html><head><script>${appearanceBootScript}</script></head><body>${body}</body></html>`;

function readInitialTheme({ mode, appearance, prefersDark = false }) {
  const { window } = new JSDOM(page, {
    beforeParse(window) {
      window.matchMedia = () => ({ matches: prefersDark });
      if (mode) window.localStorage.setItem("mezatonline-mode", mode);
      if (appearance) window.localStorage.setItem("mezatonline-appearance", appearance);
    },
    runScripts: "dangerously",
    url: "https://example.test",
  });

  const root = window.document.documentElement;
  const theme = { brand: root.dataset.brand, mode: root.className, radius: root.dataset.radius };
  window.close();
  return theme;
}

describe("initial theme before hydration", () => {
  it.each([
    ["light", "indigo", "light"],
    ["dark", "emerald", "dark"],
    ["system", "burgundy", "dark"],
  ])("supports %s mode with the %s palette", (mode, palette, expected) => {
    expect(
      readInitialTheme({
        appearance: JSON.stringify({ palette, radius: "soft" }),
        mode,
        prefersDark: true,
      }),
    ).toEqual({ brand: palette, mode: expected, radius: "soft" });
  });

  it("defaults to system mode when stored appearance is malformed", () => {
    expect(readInitialTheme({ appearance: "{broken", prefersDark: true })).toEqual({
      brand: undefined,
      mode: "dark",
      radius: undefined,
    });
  });

  it("ignores unknown palettes without discarding a saved radius", () => {
    expect(
      readInitialTheme({
        appearance: JSON.stringify({ palette: "unknown", radius: "sharp" }),
        mode: "light",
      }),
    ).toEqual({ brand: undefined, mode: "light", radius: "sharp" });
  });
});
