// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { PointerDepth } from "./PointerDepth";

function setup(props: Partial<Parameters<typeof PointerDepth>[0]> = {}) {
  const { container } = render(<PointerDepth {...props}>Card</PointerDepth>);
  const stage = container.firstElementChild as HTMLElement;
  stage.getBoundingClientRect = () => new DOMRect(0, 0, 200, 100);
  return { layer: screen.getByText("Card"), stage };
}

const read = (layer: HTMLElement) => [
  layer.style.getPropertyValue("--pointer-x"),
  layer.style.getPropertyValue("--pointer-y"),
];

/** jsdom has no PointerEvent, so the pointer type is set by hand. */
function move(stage: HTMLElement, x: number, y: number, pointerType = "mouse") {
  const event = new MouseEvent("pointermove", { bubbles: true, clientX: x, clientY: y });
  Object.defineProperty(event, "pointerType", { value: pointerType });
  fireEvent(stage, event);
}

describe("PointerDepth", () => {
  afterEach(cleanup);

  it("tilts by default and can pull toward the pointer instead", () => {
    expect(setup().layer.getAttribute("data-pointer")).toBe("tilt");
    cleanup();
    expect(setup({ mode: "magnetic" }).layer.getAttribute("data-pointer")).toBe("magnetic");
  });

  it("maps the pointer to -1..1 from the centre and clears on leave", () => {
    const { layer, stage } = setup();
    move(stage, 200, 0);
    expect(read(layer)).toEqual(["1", "-1"]);
    expect(layer.hasAttribute("data-pointer-active")).toBe(true);
    fireEvent.pointerLeave(stage);
    expect(read(layer)).toEqual(["", ""]);
    expect(layer.hasAttribute("data-pointer-active")).toBe(false);
  });

  it("ignores touch", () => {
    const { layer, stage } = setup();
    move(stage, 200, 0, "touch");
    expect(read(layer)).toEqual(["", ""]);
  });

  it("adds a decorative sheen only when asked", () => {
    expect(setup().layer.querySelector("[data-sheen]")).toBeNull();
    cleanup();
    const sheen = setup({ sheen: "foil" }).layer.querySelector("[data-sheen]");
    expect(sheen?.getAttribute("data-sheen")).toBe("foil");
    expect(sheen?.getAttribute("aria-hidden")).toBe("true");
  });
});
