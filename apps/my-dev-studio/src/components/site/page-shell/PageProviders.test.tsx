// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useThemeStore } from "@shared/runtime/user";
import { useThemeControls } from "@shared/ui/theme/context";

import { PageProviders } from "./PageProviders";

function ModeToggle() {
  const { mode, toggle } = useThemeControls();
  return (
    <button onClick={toggle} type="button">
      {mode}
    </button>
  );
}

describe("PageProviders", () => {
  afterEach(() => {
    cleanup();
    useThemeStore.setState({ activeMode: null, themePreferences: {} });
    document.documentElement.removeAttribute("class");
    for (const key of ["accent", "brand", "iconColor", "mode", "spacing", "theme"]) {
      delete document.documentElement.dataset[key];
    }
    vi.unstubAllGlobals();
  });

  it("applies runtime appearance on the root and exposes its live mode toggle", () => {
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: vi.fn(),
      matches: false,
      removeEventListener: vi.fn(),
    }));
    useThemeStore.setState({
      activeMode: "light",
      themePreferences: { brand: "aqua", spacing: "spacious" },
    });

    render(
      <PageProviders accent="cyan" defaultMode="dark" defaultTheme="platform">
        <ModeToggle />
      </PageProviders>,
    );

    const root = document.documentElement;
    expect(root.dataset.mode).toBe("light");
    expect(root.dataset.brand).toBe("aqua");
    expect(root.dataset.spacing).toBe("spacious");
    fireEvent.click(screen.getByRole("button", { name: "light" }));
    expect(root.classList.contains("dark")).toBe(true);
    expect(useThemeStore.getState().activeMode).toBe("dark");
    act(() => useThemeStore.setState({ themePreferences: {} }));
    expect(root.dataset.accent).toBe("cyan");
    expect(root.dataset.spacing).toBeUndefined();
  });
});
