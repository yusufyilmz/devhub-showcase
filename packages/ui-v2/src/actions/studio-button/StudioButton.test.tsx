// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { StudioButton } from "./StudioButton";

describe("StudioButton", () => {
  afterEach(cleanup);

  it("is static by default: no shimmer, no spotlight, classic appearance", () => {
    render(<StudioButton>Continue</StudioButton>);
    const button = screen.getByRole("button", { name: "Continue" });
    expect(button.getAttribute("data-appearance")).toBe("classic");
    expect(button.getAttribute("data-effect")).toBe("none");
    expect(button.classList.contains("motion-shimmer")).toBe(false);
  });

  it("adds the one-shot shimmer only on enabled, non-loading buttons", () => {
    const { rerender } = render(<StudioButton effect="shimmer">Continue</StudioButton>);
    expect(screen.getByRole("button").classList.contains("motion-shimmer")).toBe(true);

    rerender(
      <StudioButton disabled effect="shimmer">
        Continue
      </StudioButton>,
    );
    expect(screen.getByRole("button").classList.contains("motion-shimmer")).toBe(false);

    rerender(
      <StudioButton effect="shimmer" loading>
        Continue
      </StudioButton>,
    );
    expect(screen.getByRole("button").classList.contains("motion-shimmer")).toBe(false);
  });

  it("tracks the pointer for the spotlight effect", () => {
    render(<StudioButton effect="spotlight">Continue</StudioButton>);
    const button = screen.getByRole("button");
    fireEvent.pointerMove(button, { clientX: 10, clientY: 4 });
    expect(button.style.getPropertyValue("--spot-x")).toBe("10px");
    expect(button.style.getPropertyValue("--spot-y")).toBe("4px");
  });

  it("replaces the start icon with a spinner while loading and keeps the label", () => {
    render(
      <StudioButton loading loadingLabel="Working…" startIcon={<span>icon</span>}>
        Continue
      </StudioButton>,
    );
    expect(screen.queryByText("icon")).toBeNull();
    expect(screen.getByRole("button", { name: "Working…" })).toBeTruthy();
    expect(screen.getByRole("status")).toBeTruthy();
  });

  it("leaves sizing and decoration to the caller when unstyled", () => {
    render(<StudioButton variant="unstyled">Raw</StudioButton>);
    const button = screen.getByRole("button");
    expect(button.getAttribute("data-variant")).toBe("unstyled");
    expect(button.classList.contains("motion-press")).toBe(false);
    expect(button.classList.contains("motion-shimmer")).toBe(false);
  });
});
