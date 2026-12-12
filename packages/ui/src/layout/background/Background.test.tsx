// @vitest-environment jsdom
import { cleanup, createEvent, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Background, customGradientImage } from "./Background";

function layer(container: HTMLElement, name: string) {
  return container.querySelector(`[data-layer="${name}"]`);
}

describe("Background", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  beforeEach(() => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({
        addEventListener: vi.fn(),
        matches: false,
        removeEventListener: vi.fn(),
      })),
    );
  });

  it("renders only the surface layer by default and keeps children in the accessibility tree", () => {
    const { container } = render(<Background>Content</Background>);
    const root = container.querySelector('[data-slot="background"]');

    expect(root?.querySelectorAll("[data-layer]")).toHaveLength(1);
    expect(layer(container, "surface")?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByText("Content").closest("[aria-hidden='true']")).toBeNull();
  });

  it("marks every decorative layer as hidden and non-pointer", () => {
    const { container } = render(
      <Background blur="md" effect="aurora" image="rings" overlay="subtle" pattern="dots">
        Content
      </Background>,
    );
    for (const name of ["blur", "effect", "image", "overlay", "pattern"]) {
      const element = layer(container, name);
      expect(element?.getAttribute("aria-hidden")).toBe("true");
      expect(element?.className).toContain("pointer-events-none");
    }
  });

  it("names the effect and image on their layers so the stylesheet can draw them", () => {
    const { container, rerender } = render(
      <Background effect="aurora" image="topo">
        Content
      </Background>,
    );
    expect(layer(container, "effect")?.getAttribute("data-background-effect")).toBe("aurora");
    expect(layer(container, "image")?.getAttribute("data-background-image")).toBe("topo");
    rerender(<Background effect="grid">Content</Background>);
    expect(layer(container, "effect")?.getAttribute("data-background-effect")).toBe("grid");
    expect(layer(container, "effect")?.querySelector("svg")).toBeNull();
  });

  it("draws the orbit artwork inside the milky-way effect", () => {
    const { container } = render(<Background effect="milky-way">Content</Background>);
    const artwork = layer(container, "effect")?.querySelector("svg");
    expect(artwork?.querySelectorAll("ellipse")).toHaveLength(3);
  });

  it("draws two orbit rings inside the login-orbit effect and none for platform", () => {
    const { container, rerender } = render(<Background effect="login-orbit">Content</Background>);
    const artwork = layer(container, "effect")?.querySelector("svg");
    expect(artwork?.querySelectorAll("ellipse")).toHaveLength(2);

    rerender(<Background effect="platform">Content</Background>);
    expect(layer(container, "effect")?.getAttribute("data-background-effect")).toBe("platform");
    expect(layer(container, "effect")?.querySelector("svg")).toBeNull();
  });

  it("adds the animation class only to its own artwork layer", () => {
    const { container } = render(<Background animation="pulse">Content</Background>);
    expect(container.firstElementChild?.hasAttribute("data-animation")).toBe(false);
    expect(container.firstElementChild?.getAttribute("data-background-animation")).toBe("pulse");
    expect(layer(container, "animation")?.className).toContain("motion-pulse");
    expect(layer(container, "surface")?.className).not.toContain("motion-");
  });

  it("uses the gradient string or the custom gradient, not both", () => {
    const { container } = render(<Background gradient="primary">Content</Background>);
    expect(layer(container, "gradient")).not.toBeNull();
    expect(layer(container, "custom-gradient")).toBeNull();
  });

  it("builds custom gradients from semantic roles only", () => {
    const image = customGradientImage({ from: "secondary", to: "info", type: "linear" });
    expect(image).toBe("linear-gradient(135deg, var(--secondary), var(--info))");
    expect(customGradientImage({ type: "radial", x: 200, y: -4 })).toContain(
      "ellipse 70% 100% at 100% 0%",
    );
    expect(customGradientImage({ type: "layered-radial" })).not.toMatch(/#|rgb/);
  });

  it("moves the cursor spotlight with the mouse and resets when the pointer leaves", () => {
    const { container } = render(<Background mask="cursor-spotlight">Content</Background>);
    const root = container.querySelector<HTMLElement>('[data-slot="background"]');
    const mask = layer(container, "mask");
    if (!root || !mask) throw new Error("Expected the cursor mask and root");

    root.getBoundingClientRect = () =>
      ({
        bottom: 100,
        height: 100,
        left: 0,
        right: 200,
        top: 0,
        width: 200,
        x: 0,
        y: 0,
      }) as DOMRect;
    const move = createEvent.pointerMove(root, { clientX: 50, clientY: 25 });
    Object.defineProperty(move, "pointerType", { value: "mouse" });
    fireEvent(root, move);
    expect(mask.getAttribute("style")).toContain("--background-mask-x: 25%");
    expect(mask.getAttribute("style")).toContain("--background-mask-y: 25%");

    fireEvent.pointerLeave(root);
    expect(mask.getAttribute("style")).toContain("--background-mask-x: 50%");
  });

  it("keeps the fixed spotlight centred", () => {
    const { container } = render(<Background mask="fixed-spotlight">Content</Background>);
    expect(layer(container, "mask")?.getAttribute("style")).toContain("--background-mask-x: 50%");
  });

  it("applies size, colour and opacity options to the dots, grid and lines layers", () => {
    const { container } = render(
      <Background
        dots={{ color: "primary", opacity: 0.5, radius: 2, size: 20 }}
        grid={{ height: 30, width: 40 }}
        lines={{ angle: 10, size: 12 }}
      >
        Content
      </Background>,
    );

    const dots = layer(container, "dots") as HTMLElement;
    expect(dots.style.getPropertyValue("--layer-size")).toBe("20px");
    expect(dots.style.getPropertyValue("--layer-radius")).toBe("2px");
    expect(dots.style.getPropertyValue("--layer-color")).toBe("var(--primary)");
    expect(dots.style.opacity).toBe("0.5");
    const grid = layer(container, "grid") as HTMLElement;
    expect(grid.style.getPropertyValue("--layer-width")).toBe("40px");
    expect(grid.style.getPropertyValue("--layer-height")).toBe("30px");
    expect((layer(container, "lines") as HTMLElement).style.getPropertyValue("--layer-angle")).toBe(
      "10deg",
    );
  });

  it.each([
    ["fine", "regular", 18, 36, 24, 14, 0.2, 0.14, 0.14],
    ["wide", "wide", 24, 72, 72, 18, 0.13, 0.07, 0.049],
  ] as const)(
    "matches %s dots and %s grid and line masters",
    (dots, preset, step, width, height, pitch, dotAlpha, gridAlpha, lineAlpha) => {
      const { container } = render(<Background dots={dots} grid={preset} lines={preset} />);
      const d = (layer(container, "dots") as HTMLElement).style;
      const g = (layer(container, "grid") as HTMLElement).style;
      const l = (layer(container, "lines") as HTMLElement).style;
      expect(d.getPropertyValue("--layer-size")).toBe(`${step}px`);
      expect(d.getPropertyValue("--layer-radius")).toBe("2px");
      expect(g.getPropertyValue("--layer-width")).toBe(`${width}px`);
      expect(g.getPropertyValue("--layer-height")).toBe(`${height}px`);
      expect(l.getPropertyValue("--layer-size")).toBe(`${pitch}px`);
      expect(g.getPropertyValue("--layer-thickness")).toBe("2px");
      expect(l.getPropertyValue("--layer-thickness")).toBe("2px");
      expect([d, g, l].map((x) => Number(x.opacity))).toEqual([dotAlpha, gridAlpha, lineAlpha]);
    },
  );

  it("uses the master washes and preserves explicit gradient endpoints", () => {
    expect(customGradientImage({ type: "linear" })).toContain("36%, transparent)");
    expect(customGradientImage({ type: "radial" })).toContain("70% 100% at 25% 0%");
    expect(customGradientImage({ type: "layered-radial" })).toContain("75% 95% at 50% 20%");
    expect(customGradientImage({ angle: 90, from: "info", to: "success", type: "linear" })).toBe(
      "linear-gradient(90deg, var(--info), var(--success))",
    );
  });

  it("positions the mask window from options", () => {
    const { container } = render(
      <Background mask={{ radius: 80, x: 40, y: 20 }}>Content</Background>,
    );

    const mask = layer(container, "mask") as HTMLElement;
    expect(mask.style.getPropertyValue("--background-mask-x")).toBe("40%");
    expect(mask.style.getPropertyValue("--background-mask-y")).toBe("20%");
    expect(mask.style.getPropertyValue("--background-mask-radius")).toBe("80%");
  });
});
