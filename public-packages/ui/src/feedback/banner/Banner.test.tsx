// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Banner } from "./Banner";

describe("Banner", () => {
  afterEach(cleanup);

  it("shows a warning without announcing it automatically", () => {
    const { container } = render(<Banner tone="warning">Save a copy first.</Banner>);
    const banner = container.querySelector('[data-slot="banner"]');
    expect(banner?.getAttribute("data-tone")).toBe("warning");
    expect(banner?.hasAttribute("role")).toBe(false);
    expect(banner?.querySelector(".lucide-triangle-alert")).toBeTruthy();
  });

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
    ["info", "status-info"],
    ["success", "status-success"],
    ["error", "destructive"],
  ] as const)("uses the %s tone's semantic tile tint", (tone, color) => {
    render(<Banner tone={tone}>Workspace status</Banner>);
    const banner = screen.getByText("Workspace status").closest('[data-slot="banner"]');
    if (tone === "info" || tone === "success") {
      expect(banner?.classList).toContain(`border-${color}`);
      expect(banner?.classList).toContain(`[&_[data-slot=banner-icon]]:text-${color}-icon`);
    }
    expect(banner?.classList.contains(`[&_[data-slot=banner-icon]]:bg-${color}/14`)).toBe(true);
  });
});
