// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FeatureGuide } from "./FeatureGuide";

const steps = [
  { detail: "Tell visitors who you are.", id: "profile", title: "Profile and introduction" },
  {
    detail: "Share a page with visitors.",
    id: "guide",
    title: "Portfolio visitor guide",
    used: true,
  },
];

describe("FeatureGuide", () => {
  afterEach(cleanup);

  it("marks an unused step as used and shows the used badge for the others", () => {
    const onMarkUsed = vi.fn();
    render(<FeatureGuide onMarkUsed={onMarkUsed} steps={steps} title="Build your portfolio" />);
    fireEvent.click(screen.getByRole("button", { name: "Mark as used" }));
    expect(onMarkUsed).toHaveBeenCalledWith("profile");
    expect(screen.getByText("Used")).toBeTruthy();
    expect(
      screen.getAllByRole("listitem").map((item) => item.getAttribute("data-material")),
    ).toEqual(["translucent", "glass"]);
  });

  it("turns off tips and shows a sync error when given", () => {
    const onDisableTips = vi.fn();
    render(
      <FeatureGuide
        onDisableTips={onDisableTips}
        steps={steps}
        syncError="Try again in a moment."
        title="Build your portfolio"
      />,
    );
    const disableTips = screen.getByRole("button", { name: "Turn off automatic tips" });
    expect(disableTips.querySelector("svg")).toBeTruthy();
    expect(disableTips.textContent).toBe("");
    fireEvent.click(disableTips);
    expect(onDisableTips).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Progress did not save")).toBeTruthy();
  });
});
