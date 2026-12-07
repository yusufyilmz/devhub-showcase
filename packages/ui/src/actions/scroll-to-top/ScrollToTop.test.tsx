import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ScrollToTop } from "./ScrollToTop";

describe("ScrollToTop", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("uses a named icon-only button and scrolls immediately with reduced motion", () => {
    vi.stubGlobal("scrollY", 500);
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(<ScrollToTop />);
    const button = screen.getByRole("button", { name: "Scroll to top" });
    expect(button.textContent).toBe("");
    fireEvent.click(button);
    expect(scroll).toHaveBeenCalledWith({ behavior: "instant", top: 0 });
  });

  it("keeps the name of supplied button content", () => {
    vi.stubGlobal("scrollY", 500);
    render(<ScrollToTop>Back to start</ScrollToTop>);
    expect(screen.getByRole("button", { name: "Back to start" })).toBeTruthy();
  });
});
