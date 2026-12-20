// @vitest-environment jsdom
import { useState } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { PageForgeSectionTheme as Theme } from "@internal/types/page";

import { StylePicker, ThemeParents } from "./DesignFields";

const page = {
  document: {
    groups: [],
    schemaVersion: 2 as const,
    theme: { font: "mono" as const },
    title: "Test",
  },
  sections: [],
};
function Sample({ write }: { write: (value: Theme) => void }) {
  const [theme, setTheme] = useState<Theme>({
    animation: "none",
    brand: "burgundy",
    font: "serif",
  });
  return (
    <ThemeParents.Provider value={{ page, site: { font: "sans", theme: "canopy" } }}>
      <StylePicker
        category="Font"
        parents={{ column: { font: "mono" }, row: { font: "sans" } }}
        scope="placement"
        theme={theme}
        write={(next) => {
          write(next);
          setTheme(next);
        }}
      />
    </ThemeParents.Provider>
  );
}

describe("Design field sources", () => {
  afterEach(cleanup);
  it("reveals the nearest column setting after resetting just the placement font", () => {
    const write = vi.fn();
    const { container } = render(<Sample write={write} />);
    const field = container.querySelector('[data-setting="font"]');
    expect(field?.textContent).toContain("Serif · Placement");
    const reset = field?.querySelector("button");
    if (!reset) throw new Error("Missing font reset");
    fireEvent.click(reset);
    expect(field?.textContent).toContain("Mono · Column");
    expect(reset.disabled).toBe(true);
    expect(write).toHaveBeenCalledWith({ animation: "none", brand: "burgundy" });
  });
  it("shows a site's own preset without requiring page context", () => {
    const write = vi.fn();
    const { container } = render(
      <StylePicker category="Font" scope="site" theme={{ theme: "kiln" }} write={write} />,
    );
    expect(container.querySelector('[data-setting="weight"]')?.textContent).toContain(
      "Normal · Theme preset",
    );
    expect(write).not.toHaveBeenCalled();
  });
  it("distinguishes inherited mode from an explicit override and keeps authored motion", () => {
    const write = vi.fn();
    render(
      <ThemeParents.Provider value={{ page, site: { mode: "dark" } }}>
        <StylePicker
          category="Theme"
          scope="page"
          theme={{ animation: "none", brand: "burgundy" }}
          write={write}
        />
      </ThemeParents.Provider>,
    );
    expect(screen.getByRole("button", { name: "Mode: Default" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
    expect(screen.getByText("Dark · Site")).toBeTruthy();
  });
});
