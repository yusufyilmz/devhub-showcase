// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ThemeProvider, useThemeStore } from "@internal/runtime/theme/provider";

import { Navigation } from "./Navigation";

describe("Navigation", () => {
  afterEach(() => {
    cleanup();
    useThemeStore.setState({ activeMode: null, themePreferences: {} });
  });

  it("applies the alternate theme via keyboard and keeps it for the next page", async () => {
    render(
      <ThemeProvider accent="cyan" defaultMode="dark" defaultTheme="platform">
        <Navigation locale="tr" />
      </ThemeProvider>,
    );
    const trigger = screen.getByRole("button", { name: "Tema seç" });
    fireEvent.keyDown(trigger, { key: "Enter" });
    const paper = await screen.findByRole("menuitemradio", { name: "Kâğıt" });
    fireEvent.keyDown(paper, { key: "Enter" });
    expect(document.documentElement.dataset.theme).toBe("paper");
    expect(document.documentElement.dataset.mode).toBe("light");
    expect(document.cookie).toContain("mvp-theme=paper");
    expect(document.cookie).toContain("mvp-mode=light");
  });
});
