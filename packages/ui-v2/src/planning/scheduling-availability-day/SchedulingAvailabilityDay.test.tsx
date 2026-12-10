// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SchedulingAvailabilityDay } from "./SchedulingAvailabilityDay";

describe("SchedulingAvailabilityDay", () => {
  afterEach(cleanup);

  it("shows the unavailable label instead of time windows", () => {
    render(
      <SchedulingAvailabilityDay day="Monday" state="unavailable">
        <span>09:00 to 17:00</span>
      </SchedulingAvailabilityDay>,
    );

    expect(screen.getByText("Unavailable")).toBeTruthy();
    expect(screen.queryByText("09:00 to 17:00")).toBeNull();
  });

  it("reports enable changes and add-window requests", () => {
    const onEnabledChange = vi.fn();
    const onAddWindow = vi.fn();
    render(
      <SchedulingAvailabilityDay
        day="Monday"
        onAddWindow={onAddWindow}
        onEnabledChange={onEnabledChange}
      />,
    );

    fireEvent.click(screen.getByRole("switch", { name: "Available on Monday" }));
    fireEvent.click(screen.getByRole("button", { name: "Add hours" }));

    expect(onEnabledChange).toHaveBeenCalledWith(false);
    expect(onAddWindow).toHaveBeenCalledTimes(1);
  });

  it("lays a wide day out as a row only when its container is wide enough", () => {
    const { container } = render(<SchedulingAvailabilityDay day="Monday" />);
    const wrapper = container.firstElementChild;
    expect(wrapper?.className).toContain("@container");
    const row = wrapper?.firstElementChild?.className.split(" ") ?? [];
    expect(row).toContain("flex-col");
    expect(row).toContain("@2xl:flex-row");
  });
});
