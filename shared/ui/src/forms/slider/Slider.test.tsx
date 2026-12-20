// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { Slider } from "./Slider";

describe("Slider", () => {
  beforeAll(() => {
    Element.prototype.hasPointerCapture = vi.fn(() => false);
    Element.prototype.releasePointerCapture = vi.fn();
    Element.prototype.setPointerCapture = vi.fn();
  });

  afterEach(cleanup);

  it("changes the value by one step with the arrow keys", () => {
    const onValueChange = vi.fn();
    render(<Slider aria-label="Volume" defaultValue={[50]} onValueChange={onValueChange} />);
    const thumb = screen.getByRole("slider", { name: "Volume" });
    expect(thumb.getAttribute("aria-valuenow")).toBe("50");
    fireEvent.keyDown(thumb, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenLastCalledWith([51]);
  });

  it("jumps to the limits with Home and End", () => {
    const onValueChange = vi.fn();
    render(
      <Slider
        aria-label="Volume"
        defaultValue={[50]}
        max={80}
        min={10}
        onValueChange={onValueChange}
      />,
    );
    const thumb = screen.getByRole("slider", { name: "Volume" });
    fireEvent.keyDown(thumb, { key: "Home" });
    expect(onValueChange).toHaveBeenLastCalledWith([10]);
    fireEvent.keyDown(thumb, { key: "End" });
    expect(onValueChange).toHaveBeenLastCalledWith([80]);
  });

  it("gives each thumb of a range its own label", () => {
    render(<Slider aria-label="Price" defaultValue={[20, 80]} />);
    expect(screen.getAllByRole("slider").map((thumb) => thumb.getAttribute("aria-label"))).toEqual([
      "Price 1",
      "Price 2",
    ]);
  });

  it("enables position transitions for keyboard steps and clears them for pointer input", () => {
    render(<Slider aria-label="Volume" defaultValue={[50]} />);
    const thumb = screen.getByRole("slider", { name: "Volume" });
    const slider = thumb.closest('[data-slot="slider"]');

    fireEvent.keyDown(thumb, { key: "ArrowRight" });
    expect(thumb.getAttribute("aria-valuenow")).toBe("51");
    expect(slider?.getAttribute("data-keyboard-motion")).toBe("true");

    fireEvent.pointerDown(thumb, { button: 0 });
    expect(slider?.hasAttribute("data-keyboard-motion")).toBe(false);
  });

  it("ignores keys while disabled", () => {
    const onValueChange = vi.fn();
    render(
      <Slider aria-label="Volume" defaultValue={[50]} disabled onValueChange={onValueChange} />,
    );
    fireEvent.keyDown(screen.getByRole("slider", { name: "Volume" }), { key: "ArrowRight" });
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
