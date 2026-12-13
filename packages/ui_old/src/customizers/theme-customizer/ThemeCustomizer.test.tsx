import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useThemeStore } from "@shared/runtime/user";

import { ThemeCustomizer } from "./ThemeCustomizer";

describe("ThemeCustomizer", () => {
  afterEach(() => {
    cleanup();
    useThemeStore.setState({ activeMode: null, themePreferences: {} });
    vi.unstubAllGlobals();
  });

  it("updates the preview shell that pins data-mode", () => {
    useThemeStore.setState({ activeMode: "light", themePreferences: {} });
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: vi.fn(),
      matches: false,
      removeEventListener: vi.fn(),
    }));
    const view = render(
      <div data-brand="violet" data-mode="light">
        <ThemeCustomizer showCode={false} showPreview={false} showReset={false} />
      </div>,
    );
    const shell = view.container.firstElementChild as HTMLElement;
    expect(shell.dataset.mode).toBe("light");
    fireEvent.change(view.getByRole("combobox", { name: "Color mode" }), {
      target: { value: "dark" },
    });
    expect(shell.dataset.mode).toBe("dark");
    expect(shell.dataset.brand).toBe("violet");
    expect(shell.classList.contains("dark")).toBe(true);
    expect(document.documentElement.dataset.mode).toBe("dark");
    view.unmount();
    expect(shell.dataset.mode).toBe("light");
    expect(shell.classList.contains("dark")).toBe(false);
  });

  it("keeps the interface theme separate from system mode in the copied example", () => {
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: vi.fn(),
      matches: false,
      removeEventListener: vi.fn(),
    }));
    useThemeStore.setState({ activeMode: "system", themePreferences: { theme: "studio" } });
    const view = render(<ThemeCustomizer showPreview={false} />);
    const code = view.container.querySelector("code")?.textContent;
    expect(code).toContain('theme: "studio"');
    expect(code).toContain('matchMedia("(prefers-color-scheme: dark)")');
    expect(code).not.toContain('mode: "system"');
  });

  it("keeps the preview mode and palette when no mode is selected", () => {
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: vi.fn(),
      matches: false,
      removeEventListener: vi.fn(),
    }));
    const view = render(
      <div data-brand="sand" data-mode="dark">
        <ThemeCustomizer showCode={false} showPreview={false} showReset={false} />
      </div>,
    );
    expect(view.container.firstElementChild?.getAttribute("data-mode")).toBe("dark");
    expect(document.documentElement.dataset.mode).toBe("dark");
    expect(document.documentElement.dataset.brand).toBe("sand");
  });
});
