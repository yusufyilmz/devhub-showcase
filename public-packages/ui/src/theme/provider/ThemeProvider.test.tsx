// @vitest-environment jsdom
import { useContext } from "react";

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeContext } from "../../navigation/theme-toggle/theme-context";
import { ThemeProvider, type ThemeProviderProps } from "./ThemeProvider";
import { createThemeStore } from "./theme-store";

let systemDark = false;
const systemListeners = new Set<() => void>();

function Controls() {
  const theme = useContext(ThemeContext);
  return (
    <>
      <button onClick={theme?.toggle} type="button">
        {theme?.mode}
      </button>
      <button onClick={theme?.preferences?.reset} type="button">
        reset
      </button>
    </>
  );
}

const hostKey = { storageKey: "first:theme", version: 2 };
let store = createThemeStore(hostKey);

const mount = (options: Partial<ThemeProviderProps> = {}) =>
  render(
    <ThemeProvider accent="cyan" defaultMode="light" store={store} {...options}>
      <Controls />
    </ThemeProvider>,
  );

const root = () => document.documentElement;
const choose = (themePreferences: Record<string, string>) =>
  act(() => store.setState({ themePreferences }));
const saved = (themePreferences: Record<string, string>, activeMode: string | null = null) =>
  localStorage.setItem(
    hostKey.storageKey,
    JSON.stringify({ state: { activeMode, themePreferences }, version: hostKey.version }),
  );

describe("ThemeProvider", () => {
  beforeEach(() => {
    systemDark = false;
    store = createThemeStore(hostKey);
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: (_: string, listener: () => void) => systemListeners.add(listener),
      get matches() {
        return systemDark;
      },
      removeEventListener: (_: string, listener: () => void) => systemListeners.delete(listener),
    }));
  });

  afterEach(() => {
    cleanup();
    systemListeners.clear();
    localStorage.clear();
    for (const { name } of [...root().attributes]) root().removeAttribute(name);
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("writes saved choices, aliases, scale and companion color to the root", () => {
    mount();

    choose({ companion: "aqua", radius: "none", scale: "110", spacing: "cozy" });

    expect(root().dataset.spacing).toBe("spacious");
    expect(root().dataset.radius).toBe("square");
    expect(root().style.getPropertyValue("--scale-factor")).toBe("1.1");
    expect(root().dataset.companion).toBe("aqua");
    expect(root().style.getPropertyValue("--companion-accent")).toBe("var(--clr-aqua-600)");
    choose({ companion: "white" });
    expect(root().style.getPropertyValue("--companion-accent")).toBe("var(--clr-white)");
  });

  it("restores what the page had when choices are reset", () => {
    root().setAttribute("data-radius", "base");
    root().setAttribute("data-companion", "cyan");
    mount();
    choose({ brand: "aqua", companion: "aqua", radius: "pill", scale: "90", spacing: "compact" });

    choose({});

    expect(root().dataset.radius).toBe("base");
    expect(root().dataset.companion).toBe("cyan");
    expect(root().dataset.spacing).toBeUndefined();
    expect(root().dataset.accent).toBe("cyan");
    expect(root().dataset.iconColor).toBe("inherit");
    expect(root().style.getPropertyValue("--scale-factor")).toBe("");
    expect(root().style.getPropertyValue("--companion-accent")).toBe("");
  });

  it("restores a server value recorded by the bootstrap script", () => {
    root().setAttribute("data-radius", "pill");
    root().dataset.appearanceDefaults = JSON.stringify({ radius: "base" });
    mount();

    expect(root().dataset.radius).toBe("base");
  });

  it("applies a chosen interface theme with its preset over the page theme", () => {
    mount({ defaultTheme: "platform" });
    expect(root().dataset.theme).toBe("platform");

    choose({ theme: "winter" });

    expect(root().dataset.theme).toBe("winter");
    const winter = document.documentElement.getAttributeNames().sort();
    choose({});
    expect(root().dataset.theme).toBe("platform");
    expect(winter.length).toBeGreaterThan(root().getAttributeNames().length);
  });

  it("removes, keeps or overrides the page theme as the route asks", () => {
    root().dataset.theme = "server";
    mount().unmount();
    expect(root().dataset.theme).toBe("server");

    mount({ defaultTheme: null });
    expect(root().dataset.theme).toBeUndefined();
    choose({ theme: "winter" });
    expect(root().dataset.theme).toBeUndefined();
  });

  it("uses a chosen brand as accent, and as brand only on a themed page", () => {
    mount().unmount();
    const page = mount();
    choose({ brand: "aqua" });
    expect(root().dataset.accent).toBe("aqua");
    expect(root().dataset.brand).toBeUndefined();
    page.unmount();

    mount({ defaultTheme: "platform" });
    expect(root().dataset.brand).toBe("aqua");
  });

  it("applies the route's portfolio theme until the visitor picks one", () => {
    const page = mount({ portfolioTheme: "paper" });
    expect(root().dataset.portfolioTheme).toBe("paper");

    choose({ "portfolio-theme": "graphite" });
    expect(root().dataset.portfolioTheme).toBe("graphite");
    // A value that is not in the lists is ignored, so the route's theme stays.
    choose({ "portfolio-theme": "unknown-theme" });
    expect(root().dataset.portfolioTheme).toBe("paper");
    choose({});
    expect(root().dataset.portfolioTheme).toBe("paper");

    page.rerender(
      <ThemeProvider accent="cyan" defaultMode="light" store={store}>
        <Controls />
      </ThemeProvider>,
    );
    expect(root().dataset.portfolioTheme).toBeUndefined();
  });

  it("follows the device in system mode and lets the toggle override it", () => {
    mount({ defaultMode: "system" });
    expect(root().dataset.mode).toBe("light");

    systemDark = true;
    act(() => {
      for (const listener of [...systemListeners]) listener();
    });
    expect(root().dataset.mode).toBe("dark");
    expect(root().classList.contains("dark")).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "dark" }));
    expect(store.getState().activeMode).toBe("light");
    expect(root().classList.contains("dark")).toBe(false);

    fireEvent.click(screen.getByRole("button", { name: "reset" }));
    expect(store.getState().activeMode).toBe("system");
    expect(root().dataset.mode).toBe("dark");
  });

  it("restores saved choices after mount and picks up another tab's change", () => {
    saved({ spacing: "spacious" }, "dark");
    mount();
    expect(root().dataset.spacing).toBe("spacious");
    expect(root().dataset.mode).toBe("dark");

    saved({ spacing: "compact" }, "light");
    act(() => {
      window.dispatchEvent(new StorageEvent("storage", { key: hostKey.storageKey }));
    });
    expect(root().dataset.spacing).toBe("compact");
    expect(root().dataset.mode).toBe("light");
  });

  it("ignores another tab's storage while account settings are active", () => {
    mount();
    store.connectAccount({ save: async () => {}, values: { themePreferences: {} } });
    saved({ spacing: "compact" });

    act(() => {
      window.dispatchEvent(new StorageEvent("storage", { key: hostKey.storageKey }));
    });

    expect(root().dataset.spacing).toBeUndefined();
  });

  describe.each([
    { defaultMode: "light", glow: true, host: "a studio", resetMode: "system" },
    { defaultMode: "dark", glow: false, host: "a marketplace", resetMode: "dark" },
  ] as const)("for $host", ({ defaultMode, glow, resetMode }) => {
    const options = { defaultMode, defaultPointerEffects: glow, resetMode };
    const pointer = () => root().getAttribute("data-effect-allow-pointer-effects");

    it("starts from the host's defaults and returns to them on reset", () => {
      mount(options);
      expect(root().dataset.mode).toBe(defaultMode);
      expect(pointer()).toBe(glow ? null : "0");

      choose({ "effect-allow-pointer-effects": glow ? "0" : "1" });
      expect(pointer()).toBe(glow ? "0" : "1");

      fireEvent.click(screen.getByRole("button", { name: "reset" }));
      expect(store.getState()).toEqual({ activeMode: resetMode, themePreferences: {} });
      expect(pointer()).toBe(glow ? null : "0");
    });
  });

  it("swaps the default theme for a brand and back again on reset", () => {
    mount({ accent: undefined, brandReplacesTheme: true, defaultTheme: "royal-indigo" });

    choose({ brand: "copper" });
    expect(root().dataset.brand).toBe("copper");
    expect(root().dataset.theme).toBeUndefined();
    expect(root().dataset.accent).toBeUndefined();

    fireEvent.click(screen.getByRole("button", { name: "reset" }));
    expect(root().dataset.theme).toBe("royal-indigo");
    expect(root().dataset.brand).toBeUndefined();
  });

  it("restores a new page default after a brand replaced the first one", () => {
    root().dataset.appearanceDefaults = JSON.stringify({ theme: "royal-indigo" });
    saved({});

    mount({ brandReplacesTheme: true, defaultTheme: "winter" });

    expect(root().dataset.theme).toBe("winter");
  });
});
