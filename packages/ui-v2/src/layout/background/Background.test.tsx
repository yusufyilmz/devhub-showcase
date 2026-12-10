// @vitest-environment jsdom
import { cleanup, createEvent, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Background, customGradientImage } from "./Background";

function layer(container: HTMLElement, name: string) {
  return container.querySelector(`[data-background-layer="${name}"]`);
}

describe("Background", () => {
  afterEach(cleanup);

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

    expect(root?.querySelectorAll("[data-background-layer]")).toHaveLength(1);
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

  it("lets light effects settle in once, but keeps linework still", () => {
    const { container, rerender } = render(<Background effect="aurora">Content</Background>);
    expect(layer(container, "effect")?.className).toContain("motion-wash-in");
    rerender(<Background effect="grid">Content</Background>);
    expect(layer(container, "effect")?.className).not.toContain("motion-wash-in");
  });

  it("adds the animation class only to its own artwork layer", () => {
    const { container } = render(<Background animation="pulse">Content</Background>);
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
    expect(customGradientImage({ type: "radial", x: 200, y: -4 })).toContain("circle at 100% 0%");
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
});
