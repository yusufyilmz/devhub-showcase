// @vitest-environment jsdom
import type { ReactNode } from "react";

import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeContext } from "../../navigation/theme-toggle/theme-context";
import { ThemeProvider } from "./ThemeProvider";
import { createThemeStore } from "./theme-store";
import { useAppearance } from "./useAppearance";

const hostKey = { storageKey: "appearance:theme", version: 1 };
let store = createThemeStore(hostKey);

const root = () => document.documentElement;
const saved = () => store.getState().themePreferences;
const provider = ({ children }: { children: ReactNode }) => (
  <ThemeProvider defaultMode="light" defaultTheme="platform" store={store}>
    {children}
  </ThemeProvider>
);
const mount = () => renderHook(() => useAppearance(), { wrapper: provider });

describe("useAppearance", () => {
  beforeEach(() => {
    store = createThemeStore(hostKey);
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: () => {},
      matches: false,
      removeEventListener: () => {},
    }));
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    for (const { name } of [...root().attributes]) root().removeAttribute(name);
    vi.unstubAllGlobals();
  });

  it("keeps both changes made in one click", () => {
    const { result } = mount();

    act(() => {
      result.current.setFont("serif");
      result.current.setRadius("pill");
    });

    expect(saved()).toEqual({ font: "serif", radius: "pill" });
    expect(root().dataset.font).toBe("serif");
    expect(root().dataset.radius).toBe("pill");
  });

  it("merges, and clears a key given undefined", () => {
    const { result } = mount();
    act(() => result.current.setAppearanceVariables({ font: "serif", spacing: "compact" }));

    act(() => result.current.setAppearanceVariables({ radius: "pill", spacing: undefined }));

    expect(result.current.values).toEqual({ font: "serif", radius: "pill" });
  });

  it("starts fresh when the theme changes, keeping the choices made with it", () => {
    const { result } = mount();
    act(() => result.current.setFont("serif"));

    act(() => result.current.setTheme("ink"));
    expect(saved()).toEqual({ theme: "ink" });

    act(() => result.current.setAppearanceVariables({ font: "mono", theme: "bloom" }));
    expect(saved()).toEqual({ font: "mono", theme: "bloom" });
  });

  it("lets an explicit font win over a portfolio theme", () => {
    const { result } = mount();

    act(() => result.current.setAppearanceVariables({ font: "mono", "portfolio-theme": "bloom" }));

    expect(result.current.values).toMatchObject({
      font: "mono",
      "portfolio-theme": "bloom",
      radius: "pill",
    });
  });

  it("sends mode to the mode choice and reset clears it all", () => {
    const { result } = mount();

    act(() => result.current.setAppearanceVariables({ mode: "dark" }));
    expect(result.current.mode).toBe("dark");
    expect(result.current.activeMode).toBe("dark");
    expect(saved()).toEqual({});

    act(() => result.current.setFontSize("lg"));
    act(() => result.current.reset());
    expect(result.current.values).toEqual({});
    expect(result.current.activeMode).toBe("system");
  });

  it("keeps both changes without a provider", () => {
    const { result } = renderHook(() => useAppearance());

    act(() => {
      result.current.setFont("serif");
      result.current.setSpacing("compact");
    });

    expect(result.current.values).toEqual({ font: "serif", spacing: "compact" });
  });

  it("works with a host that only has setValues", () => {
    const setValues = vi.fn();
    const preferences = {
      activeMode: null,
      reset: vi.fn(),
      setMode: vi.fn(),
      setValues,
      values: { font: "serif" as const },
    };
    const { result } = renderHook(() => useAppearance(), {
      wrapper: ({ children }: { children: ReactNode }) => (
        <ThemeContext.Provider value={{ mode: "light", preferences, toggle: vi.fn() }}>
          {children}
        </ThemeContext.Provider>
      ),
    });

    act(() => result.current.setRadius("pill"));

    expect(setValues).toHaveBeenCalledWith({ font: "serif", radius: "pill" });
  });
});
