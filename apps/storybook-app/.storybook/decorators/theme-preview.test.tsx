import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ThemePreview } from "./theme-preview";

describe("Storybook theme isolation", () => {
  afterEach(cleanup);

  it("switches the root theme for portaled controls and restores the host on unmount", () => {
    const root = document.documentElement;
    root.dataset.brand = "sand";
    root.dataset.theme = "light";
    const view = render(
      <ThemePreview globals={{ brand: "aqua", mode: "dark" }}>Preview</ThemePreview>,
    );
    expect(root.dataset.brand).toBe("aqua");
    expect(root.dataset.theme).toBe("dark");
    expect(root.classList.contains("dark")).toBe(true);
    view.rerender(<ThemePreview globals={{ brand: "white", mode: "light" }}>Preview</ThemePreview>);
    expect(root.dataset.brand).toBe("white");
    expect(root.classList.contains("dark")).toBe(false);
    view.unmount();
    expect(root.dataset.brand).toBe("sand");
    expect(root.dataset.theme).toBe("light");
    expect(root.hasAttribute("data-spacing")).toBe(false);
    delete root.dataset.brand;
    delete root.dataset.theme;
  });

  it("defaults to the platform brand that the Figma masters use", () => {
    render(
      <ThemePreview globals={{}} themeDocument={false}>
        <span>Default sample</span>
      </ThemePreview>,
    );
    expect(screen.getByText("Default sample").parentElement?.dataset.brand).toBe("platform");
  });

  it("keeps sibling previews independent and preserves the document theme", () => {
    const root = document.documentElement;
    const initialBrand = root.getAttribute("data-brand");
    render(
      <>
        <ThemePreview
          globals={{ brand: "sand", mode: "light", spacing: "compact" }}
          themeDocument={false}
        >
          <span>Sand sample</span>
        </ThemePreview>
        <ThemePreview
          globals={{ brand: "aqua", mode: "dark", motion: "reduced", spacing: "spacious" }}
          themeDocument={false}
        >
          <span>Aqua sample</span>
        </ThemePreview>
      </>,
    );
    const sand = screen.getByText("Sand sample").parentElement;
    const aqua = screen.getByText("Aqua sample").parentElement;
    expect(sand?.dataset).toMatchObject({ brand: "sand", spacing: "compact", theme: "light" });
    expect(aqua?.dataset).toMatchObject({
      brand: "aqua",
      motion: "reduced",
      spacing: "spacious",
      theme: "dark",
    });
    expect(root.getAttribute("data-brand")).toBe(initialBrand);
  });
});
