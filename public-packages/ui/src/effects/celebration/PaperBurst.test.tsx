// @vitest-environment jsdom
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PaperBurst } from "./PaperBurst";

const context = {
  clearRect: vi.fn(),
  fillRect: vi.fn(),
  restore: vi.fn(),
  rotate: vi.fn(),
  save: vi.fn(),
  scale: vi.fn(),
  setTransform: vi.fn(),
  translate: vi.fn(),
};

describe("PaperBurst", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context as never);
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.clearAllMocks();
    document.documentElement.removeAttribute("data-animation");
  });

  it("is decoration that draws nothing until triggered", () => {
    const { container } = render(<PaperBurst burst={0} />);
    act(() => vi.advanceTimersByTime(100));
    expect(container.querySelector("canvas")?.getAttribute("aria-hidden")).toBe("true");
    expect(context.fillRect).not.toHaveBeenCalled();
  });

  it("draws when the trigger changes and then stops by itself", () => {
    const { rerender } = render(<PaperBurst burst={0} />);
    rerender(<PaperBurst burst={1} count={5} />);
    act(() => vi.advanceTimersByTime(100));
    expect(context.fillRect).toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(5000));
    context.fillRect.mockClear();
    act(() => vi.advanceTimersByTime(500));
    expect(context.fillRect).not.toHaveBeenCalled();
  });

  it("draws nothing when animation is off", () => {
    document.documentElement.setAttribute("data-animation", "none");
    render(<PaperBurst burst={1} />);
    act(() => vi.advanceTimersByTime(100));
    expect(context.fillRect).not.toHaveBeenCalled();
  });
});
