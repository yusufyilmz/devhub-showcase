// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SchedulingActivityRow } from "./SchedulingActivityRow";

describe("SchedulingActivityRow", () => {
  afterEach(cleanup);

  it("reports the next completed value from its completion control", () => {
    const onCompletedChange = vi.fn();
    render(
      <SchedulingActivityRow onCompletedChange={onCompletedChange} time="13:00" title="Lunch" />,
    );

    fireEvent.click(screen.getByRole("checkbox", { name: "Mark Lunch complete" }));

    expect(onCompletedChange).toHaveBeenCalledWith(true);
  });

  it("hides the description in the compact layout", () => {
    render(
      <SchedulingActivityRow
        description="Chicken & quinoa bowl"
        layout="compact"
        time="13:00"
        title="Lunch"
      />,
    );

    expect(screen.queryByText("Chicken & quinoa bowl")).toBeNull();
  });
});
