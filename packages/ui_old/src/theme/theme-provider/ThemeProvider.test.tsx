import { runInNewContext } from "node:vm";

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { storage } from "@shared/config/storage";
import { themeBootstrapScript, themeStorage } from "@shared/runtime/storage";
import { useThemeStore, useUserConfigStore } from "@shared/runtime/user";

import { ThemeToggle } from "../theme-toggle/theme-toggle";
import { ThemeProvider } from "./ThemeProvider";

function Page({ defaultMode = "dark" }: { defaultMode?: "light" | "dark" | "system" }) {
  return (
    <ThemeProvider accent="cyan" defaultMode={defaultMode}>
      <ThemeToggle />
    </ThemeProvider>
  );
}

describe("Shared document theme", () => {
  it("restores appearance before paint and preserves it when mode changes", () => {
    useThemeStore.getState().setThemePreferences({
      accent: "violet",
      brand: "aqua",
      "effect-glow-blur": "38px",
      "effect-intensity": "subtle",
      "icon-color": "primary",
      radius: "pill",
      scale: "110",
      spacing: "compact",
    });
    runInNewContext(themeBootstrapScript("dark"), {
      document,
      localStorage,
      matchMedia: window.matchMedia,
    });
    expect(document.documentElement.dataset.iconColor).toBe("primary");
    expect(document.documentElement.dataset.spacing).toBe("compact");
    expect(document.documentElement.dataset.effectGlowBlur).toBe("38px");
    expect(document.documentElement.dataset.effectIntensity).toBe("subtle");
    expect(document.documentElement.style.getPropertyValue("--text-scale")).toBe("1.1");
    render(<Page />);
    expect(document.documentElement.dataset.accent).toBe("aqua");
    expect(document.documentElement.dataset.brand).toBeUndefined();
    fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
    expect(document.documentElement.dataset.iconColor).toBe("primary");
    expect(document.documentElement.dataset.spacing).toBe("compact");
    expect(document.documentElement.dataset.accent).toBe("aqua");
    act(() => useThemeStore.setState({ themePreferences: { spacing: "spacious" } }));
    expect(document.documentElement.dataset.iconColor).toBe("inherit");
    expect(document.documentElement.dataset.effectGlowBlur).toBeUndefined();
    expect(document.documentElement.dataset.effectIntensity).toBeUndefined();
    expect(document.documentElement.dataset.spacing).toBe("spacious");
    act(() => useThemeStore.setState({ themePreferences: { brand: "pink" } }));
    expect(document.documentElement.dataset.accent).toBe("pink");
    expect(document.documentElement.dataset.brand).toBeUndefined();
    act(() => useThemeStore.setState({ themePreferences: {} }));
    expect(document.documentElement.dataset.accent).toBe("cyan");
  });
  it.each(["relaxed", "cozy", "wide", "extra"])(
    "restores legacy %s spacing as spacious before and after hydration",
    async (spacing) => {
      localStorage.setItem(
        themeStorage.name,
        JSON.stringify({ state: { themePreferences: { spacing } }, version: storage.version }),
      );
      runInNewContext(themeBootstrapScript("dark"), {
        document,
        localStorage,
        matchMedia: window.matchMedia,
      });
      expect(document.documentElement.dataset.spacing).toBe("spacious");

      await useThemeStore.persist.rehydrate();
      expect(useThemeStore.getState().themePreferences.spacing).toBe("spacious");
      render(<Page />);
      expect(document.documentElement.dataset.spacing).toBe("spacious");
    },
  );

  it("restores the provider icon color when the viewer resets their choice", () => {
    render(
      <ThemeProvider accent="cyan" defaultIconColor="muted" defaultMode="light">
        <ThemeToggle />
      </ThemeProvider>,
    );
    const root = document.documentElement;
    expect(root.dataset.iconColor).toBe("muted");
    act(() => useThemeStore.getState().setThemePreferences({ "icon-color": "foreground" }));
    expect(root.dataset.iconColor).toBe("foreground");
    act(() => useThemeStore.setState({ themePreferences: {} }));
    expect(root.dataset.iconColor).toBe("muted");
  });

  it("applies a saved portfolio theme and restores the page theme when it is cleared", () => {
    render(<Page />);
    act(() => useThemeStore.setState({ themePreferences: { "portfolio-theme": "gloom" } }));
    expect(document.documentElement.dataset.portfolioTheme).toBe("gloom");
    expect(document.documentElement.style.getPropertyValue("--portfolio-bg-dark")).toBe("14 12 18");
    act(() => useThemeStore.setState({ themePreferences: {} }));
    expect(document.documentElement.dataset.portfolioTheme).toBeUndefined();
    expect(document.documentElement.style.getPropertyValue("--portfolio-bg-dark")).toBe("");
  });
  it("keeps the companion on the palette until a companion color is chosen", () => {
    render(<Page />);
    expect(document.documentElement.style.getPropertyValue("--companion-accent")).toBe("");
    act(() => useThemeStore.setState({ themePreferences: { brand: "cyan", companion: "red" } }));
    expect(document.documentElement.dataset.accent).toBe("cyan");
    expect(document.documentElement.dataset.companion).toBe("red");
    expect(document.documentElement.style.getPropertyValue("--companion-accent")).toBe(
      "var(--clr-red-600)",
    );
    act(() => useThemeStore.setState({ themePreferences: { brand: "cyan" } }));
    expect(document.documentElement.dataset.accent).toBe("cyan");
    expect(document.documentElement.dataset.companion).toBeUndefined();
    expect(document.documentElement.style.getPropertyValue("--companion-accent")).toBe("");
  });
  let dark: boolean;
  let change: (() => void) | undefined;
  beforeEach(() => {
    dark = false;
    change = undefined;
    useThemeStore.setState({ activeMode: null, themePreferences: {} });
    useUserConfigStore.getState().clearUser();
    localStorage.clear();
    document.documentElement.removeAttribute("data-appearance-defaults");
    document.documentElement.removeAttribute("data-spacing");
    document.documentElement.removeAttribute("data-brand");
    document.documentElement.removeAttribute("data-theme");
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: (_: string, cb: () => void) => {
        change = cb;
      },
      matches: dark,
      removeEventListener: vi.fn(),
    }));
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });
  it("keeps a homepage choice on a different studio page and before paint", () => {
    const home = render(<Page />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
    home.unmount();
    document.documentElement.dataset.mode = "dark";
    runInNewContext(themeBootstrapScript("dark"), {
      document,
      localStorage,
      matchMedia: window.matchMedia,
    });
    expect(document.documentElement.dataset.mode).toBe("light");
    render(<Page />);
    expect(screen.getByRole("button", { name: "Switch to dark theme" })).toBeTruthy();
  });
  it("switches the default palette and mode with the route while honoring viewer choices", () => {
    const { rerender } = render(
      <ThemeProvider accent="cyan" defaultMode="dark" defaultTheme="platform">
        <ThemeToggle />
      </ThemeProvider>,
    );
    const root = document.documentElement;
    expect(root.dataset.theme).toBe("platform");
    expect(root.dataset.mode).toBe("dark");

    act(() => useThemeStore.setState({ activeMode: "light", themePreferences: { brand: "aqua" } }));
    expect(root.dataset.brand).toBe("aqua");
    expect(root.dataset.theme).toBe("platform");
    expect(root.dataset.accent).toBe("aqua");
    expect(root.dataset.mode).toBe("light");

    act(() => useThemeStore.setState({ themePreferences: { theme: "studio" } }));
    expect(root.dataset.theme).toBe("studio");

    act(() => useThemeStore.setState({ themePreferences: { theme: "platform" } }));
    expect(root.dataset.theme).toBe("platform");
    expect(root.dataset.mode).toBe("light");

    rerender(
      <ThemeProvider accent="cyan" defaultMode="light" defaultTheme={null}>
        <ThemeToggle />
      </ThemeProvider>,
    );
    expect(root.dataset.brand).toBeUndefined();
    expect(root.dataset.accent).toBe("cyan");
    expect(root.dataset.mode).toBe("light");
  });

  it("rejects a theme in the palette field and a mode in the theme field", () => {
    useThemeStore.getState().setThemePreferences({ brand: "studio", theme: "light" });
    expect(useThemeStore.getState().themePreferences).toEqual({});
    expect(useThemeStore.getState().activeMode).toBeNull();
  });

  it("applies the Studio theme before paint and keeps the theme on mode changes", async () => {
    const root = document.documentElement;
    root.dataset.theme = "platform";
    localStorage.setItem(
      themeStorage.name,
      JSON.stringify({
        state: { activeMode: "light", themePreferences: { theme: "studio" } },
        version: storage.version,
      }),
    );
    runInNewContext(themeBootstrapScript("dark"), { document, localStorage });
    expect(root.dataset.theme).toBe("studio");
    expect(root.dataset.brand).toBeUndefined();
    await useThemeStore.persist.rehydrate();
    expect(useThemeStore.getState().themePreferences).toEqual({ theme: "studio" });
    render(
      <ThemeProvider accent="cyan" defaultMode="dark" defaultTheme="platform">
        <ThemeToggle />
      </ThemeProvider>,
    );
    act(() => useThemeStore.getState().setActiveMode("dark"));
    expect(root.dataset.mode).toBe("dark");
    expect(root.dataset.theme).toBe("studio");
    act(() => useThemeStore.setState({ themePreferences: {} }));
    expect(root.dataset.theme).toBe("platform");
  });

  it("overlays a saved palette and mode before the first paint", () => {
    const root = document.documentElement;
    root.dataset.theme = "platform";
    localStorage.setItem(
      themeStorage.name,
      JSON.stringify({
        state: { activeMode: "light", themePreferences: { brand: "aqua" } },
        version: storage.version,
      }),
    );
    runInNewContext(themeBootstrapScript("dark"), {
      document,
      localStorage,
      matchMedia: window.matchMedia,
    });
    expect(root.dataset.brand).toBe("aqua");
    expect(root.dataset.theme).toBe("platform");
    expect(root.dataset.accent).toBe("aqua");
    expect(root.dataset.mode).toBe("light");
  });

  it("follows the device in system mode and preserves an explicit override", () => {
    render(<Page defaultMode="system" />);
    dark = true;
    // Drive the same callback matchMedia dispatches in a browser.
    act(() => change?.());
    expect(document.documentElement.dataset.mode).toBe("dark");
    fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
    dark = false;
    act(() => change?.());
    dark = true;
    act(() => change?.());
    expect(document.documentElement.dataset.mode).toBe("light");
  });
  it("accepts preference changes from another tab", () => {
    render(<Page />);
    const newValue = JSON.stringify({
      state: {
        activeMode: "light",
        themePreferences: { accent: "emerald", spacing: "spacious" },
      },
      version: storage.version,
    });
    localStorage.setItem(themeStorage.name, newValue);
    fireEvent(window, new StorageEvent("storage", { key: themeStorage.name, newValue }));
    expect(document.documentElement.dataset.mode).toBe("light");
    expect(document.documentElement.dataset.spacing).toBe("spacious");
    expect(document.documentElement.dataset.accent).toBe("emerald");
  });
  it("still toggles when local storage is blocked", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Blocked");
    });
    render(<Page />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
    expect(document.documentElement.dataset.mode).toBe("light");
  });
  it("ignores old theme keys and leaves the cached user alone when the theme is cleared", () => {
    localStorage.setItem("mydevstudio-theme", "light");
    localStorage.setItem("data-spacing", "spacious");
    useUserConfigStore.getState().setUser({ id: "owner", name: "Yusuf" });
    render(<Page />);
    expect(document.documentElement.dataset.mode).toBe("dark");
    expect(useThemeStore.getState().themePreferences).toEqual({});

    fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
    localStorage.removeItem(themeStorage.name);
    fireEvent(window, new StorageEvent("storage", { key: themeStorage.name }));
    expect(document.documentElement.dataset.mode).toBe("dark");
    expect(localStorage.getItem(themeStorage.name)).toBeNull();
    expect(useUserConfigStore.getState().user?.id).toBe("owner");
  });
});
