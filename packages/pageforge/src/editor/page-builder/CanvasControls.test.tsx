// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ResizeHandle } from "./CanvasControls";

describe("Canvas resizing", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("commits unscaled heights only on pointer release and cancels with Escape", () => {
    const commit = vi.fn();
    render(
      <div style={{ minHeight: 200 }}>
        <ResizeHandle commit={commit} label="Resize row height" value={200} />
      </div>,
    );
    const handle = screen.getByRole("separator", { name: "Resize row height" });
    const row = handle.parentElement!;
    handle.setPointerCapture = vi.fn();
    vi.spyOn(row, "offsetWidth", "get").mockReturnValue(1200);
    vi.spyOn(row, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 900, 150));
    function start() {
      fireEvent.pointerDown(handle, { button: 0, clientY: 150, pointerId: 7 });
      fireEvent.pointerMove(handle, { clientY: 180, pointerId: 7 });
    }
    start();
    expect(row.style.minHeight).toBe("240px");
    fireEvent.keyDown(handle, { key: "Escape" });
    fireEvent.pointerUp(handle, { pointerId: 7 });
    expect(row.style.minHeight).toBe("200px");
    expect(commit).not.toHaveBeenCalled();
    start();
    fireEvent.pointerUp(handle, { pointerId: 7 });
    expect(commit).toHaveBeenCalledExactlyOnceWith(240);
  });

  it("resizes a split with arrows and precision steps", () => {
    const commit = vi.fn();
    render(<ResizeHandle columns commit={commit} label="Resize page columns" value={35} />);
    const divider = screen.getByRole("separator", { name: "Resize page columns" });
    fireEvent.keyDown(divider, { key: "ArrowRight" });
    expect(commit).toHaveBeenLastCalledWith(40);
    fireEvent.keyDown(divider, { key: "ArrowLeft", shiftKey: true });
    expect(commit).toHaveBeenLastCalledWith(34);
  });
});
