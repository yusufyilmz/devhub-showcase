// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Banner } from "./Banner";

describe("Banner", () => {
  afterEach(cleanup);

  it("renders its message", () => {
    render(<Banner>Your workspace is private until you publish.</Banner>);
    expect(screen.getByText("Your workspace is private until you publish.")).toBeTruthy();
  });

  it("uses an alert role only for the error tone", () => {
    const { rerender } = render(<Banner tone="error">Save failed</Banner>);
    expect(screen.getByRole("alert")).toBeTruthy();
    rerender(<Banner tone="info">Heads up</Banner>);
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it.each([
    ["default", "primary"],
    ["info", "info"],
    ["success", "success"],
    ["error", "destructive"],
  ] as const)("uses the %s tone's semantic tile tint", (tone, color) => {
    render(<Banner tone={tone}>Workspace status</Banner>);
    const banner = screen.getByText("Workspace status").closest('[data-slot="banner"]');
    expect(banner?.classList.contains(`[&_[data-slot=banner-icon]]:bg-${color}/14`)).toBe(true);
  });
});
