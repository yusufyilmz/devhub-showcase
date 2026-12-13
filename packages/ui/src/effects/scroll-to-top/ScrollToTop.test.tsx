// @vitest-environment jsdom

import { act } from "react";

import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { fakeScrollBox } from "../scroll/testing";
import { ScrollToTop } from "./ScrollToTop";

const button = () => {
  const node = document.querySelector<HTMLButtonElement>('[data-slot="scroll-to-top"]');
  if (!node) throw new Error("Missing scroll to top button");
  return node;
};

describe("ScrollToTop", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({
        addEventListener: vi.fn(),
        matches: false,
        removeEventListener: vi.fn(),
      }),
    );
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("appears past the offset and takes its own scrolling box back to the top", () => {
    const box = document.createElement("div");
    box.style.overflowY = "auto";
    document.body.append(box);
    const scrollTo = fakeScrollBox(box);
    const toTop = vi.fn();
    box.scrollTo = toTop;
    render(<ScrollToTop offset={100} />, { container: box });

    expect(button().getAttribute("aria-label")).toBe("Scroll to top");
    expect(button().getAttribute("aria-hidden")).toBe("true");
    expect(button().tabIndex).toBe(-1);
    act(() => scrollTo(150));
    expect(button().getAttribute("aria-hidden")).toBe("false");
    fireEvent.click(button());
    expect(toTop).toHaveBeenCalledWith({ behavior: "smooth", top: 0 });
    box.remove();
  });

  it("turns its label into a bouncing arrow at the end of the content", () => {
    const box = document.createElement("div");
    box.style.overflowY = "auto";
    document.body.append(box);
    const scrollTo = fakeScrollBox(box, { content: 1000, height: 200 });
    render(<ScrollToTop offset={100}>Back to top</ScrollToTop>, { container: box });

    act(() => scrollTo(400));
    const midway = button();
    expect(midway.textContent).toBe("Back to top");
    expect(midway.className).not.toContain("animate-bounce");

    act(() => scrollTo(800));
    expect(button()).toBe(midway);
    expect(button().textContent).toBe("");
    expect(button().querySelector("svg")).not.toBeNull();
    expect(button().getAttribute("aria-label")).toBe("Back to top");
    expect(button().className).toContain("animate-bounce");
    box.remove();
  });

  it("stays still at the end when bounce is off", () => {
    const box = document.createElement("div");
    box.style.overflowY = "auto";
    document.body.append(box);
    const scrollTo = fakeScrollBox(box, { content: 1000, height: 200 });
    render(<ScrollToTop bounce={false} />, { container: box });

    act(() => scrollTo(800));
    expect(button().className).not.toContain("animate-bounce");
    box.remove();
  });
});
