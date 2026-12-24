// @vitest-environment jsdom
import { useContext } from "react";

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeContext } from "@mystudio/ui/theme/context";

import { accountPreferenceSession } from "../storage/account-preference-session";
import { ThemeProvider, type ThemeProviderOptions } from "./ThemeProvider";
import { themeStorage } from "./theme-storage";
import { useThemeStore } from "./theme-store";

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

const mount = (options: Partial<ThemeProviderOptions> = {}) =>
  render(
    <ThemeProvider accent="cyan" defaultMode="light" {...options}>
      <Controls />
    </ThemeProvider>,
  );

const root = () => document.documentElement;
const choose = (themePreferences: Record<string, string>) =>
  act(() => useThemeStore.setState({ themePreferences }));
const saved = (themePreferences: Record<string, string>, activeMode: string | null = null) =>
  localStorage.setItem(
    themeStorage.name,
    JSON.stringify({ state: { activeMode, themePreferences }, version: themeStorage.version }),
  );

describe("ThemeProvider", () => {
  beforeEach(() => {
    systemDark = false;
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
    accountPreferenceSession.load(undefined);
    useThemeStore.setState({ activeMode: null, themePreferences: {} });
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
    choose({ "portfolio-theme": "unknown-theme" });
    expect(root().getAttribute("data-portfolio-theme")).toBe("unknown-theme");
    choose({});
    expect(root().dataset.portfolioTheme).toBe("paper");

    page.rerender(
      <ThemeProvider accent="cyan" defaultMode="light">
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
    expect(useThemeStore.getState().activeMode).toBe("light");
    expect(root().classList.contains("dark")).toBe(false);

    fireEvent.click(screen.getByRole("button", { name: "reset" }));
    expect(useThemeStore.getState().activeMode).toBe("system");
    expect(root().dataset.mode).toBe("dark");
  });

  it("restores saved choices after mount and picks up another tab's change", () => {
    saved({ spacing: "spacious" }, "dark");
    // A fresh page has not read storage yet; earlier cases in this file already have.
    vi.spyOn(useThemeStore.persist, "hasHydrated").mockReturnValue(false);
    mount();
    expect(root().dataset.spacing).toBe("spacious");
    expect(root().dataset.mode).toBe("dark");

    saved({ spacing: "compact" }, "light");
    act(() => {
      window.dispatchEvent(new StorageEvent("storage", { key: themeStorage.name }));
    });
    expect(root().dataset.spacing).toBe("compact");
    expect(root().dataset.mode).toBe("light");
  });

  it("ignores another tab's storage while account settings are active", () => {
    mount();
    accountPreferenceSession.load({}, "owner");
    saved({ spacing: "compact" });

    act(() => {
      window.dispatchEvent(new StorageEvent("storage", { key: themeStorage.name }));
    });

    expect(root().dataset.spacing).toBeUndefined();
  });
});
