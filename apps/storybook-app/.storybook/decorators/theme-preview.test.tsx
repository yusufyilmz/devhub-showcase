import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Mail } from "@mystudio/ui/icons";

import { ThemePreview } from "./theme-preview";

describe("Storybook theme isolation", () => {
  afterEach(cleanup);

  it("switches the root theme for portaled controls and restores the host on unmount", () => {
    const root = document.documentElement;
    root.dataset.brand = "sand";
    root.dataset.mode = "light";
    const view = render(
      <ThemePreview
        globals={{ brand: "aqua", iconColor: "primary", mode: "dark", shadow: "strong" }}
      >
        Preview
      </ThemePreview>,
    );
    expect(root.dataset.brand).toBe("aqua");
    expect(root.dataset.iconColor).toBe("primary");
    expect(root.dataset.shadow).toBe("strong");
    expect(root.dataset.mode).toBe("dark");
    expect(root.classList.contains("dark")).toBe(true);
    expect(root.style.getPropertyValue("--companion-accent")).toBe("var(--clr-cyan-600)");
    view.rerender(<ThemePreview globals={{ brand: "white", mode: "light" }}>Preview</ThemePreview>);
    expect(root.dataset.brand).toBe("white");
    expect(root.dataset.iconColor).toBe("inherit");
    expect(root.dataset.shadow).toBe("soft");
    expect(root.classList.contains("dark")).toBe(false);
    view.unmount();
    expect(root.dataset.brand).toBe("sand");
    expect(root.dataset.iconColor).toBeUndefined();
    expect(root.dataset.shadow).toBeUndefined();
    expect(root.dataset.mode).toBe("light");
    expect(root.hasAttribute("data-spacing")).toBe(false);
    expect(root.style.getPropertyValue("--companion-accent")).toBe("");
    delete root.dataset.brand;
    delete root.dataset.mode;
  });

  it("applies Lucide defaults but keeps explicit sizes and strokes", () => {
    const { container } = render(
      <ThemePreview globals={{ iconScaling: "fixed", iconSize: "32px", iconStroke: "1_5px" }}>
        <Mail />
        <Mail size={16} strokeWidth={3} />
      </ThemePreview>,
    );
    const [normal, override] = container.querySelectorAll("svg");
    expect(normal?.getAttribute("width")).toBe("32");
    expect(normal?.getAttribute("stroke-width")).toBe("1.5");
    expect(normal?.firstElementChild?.getAttribute("vector-effect")).toBe("non-scaling-stroke");
    expect(override?.getAttribute("width")).toBe("16");
    expect(override?.getAttribute("stroke-width")).toBe("3");
  });

  it("defaults to the platform theme that the Figma masters use", () => {
    render(
      <ThemePreview globals={{}} themeDocument={false}>
        <span>Default sample</span>
      </ThemePreview>,
    );
    expect(screen.getByText("Default sample").parentElement?.dataset.theme).toBe("platform");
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
    expect(sand?.dataset).toMatchObject({ brand: "sand", mode: "light", spacing: "compact" });
    expect(aqua?.dataset).toMatchObject({
      brand: "aqua",
      mode: "dark",
      motion: "reduced",
      spacing: "spacious",
    });
    expect(root.getAttribute("data-brand")).toBe(initialBrand);
  });
});
