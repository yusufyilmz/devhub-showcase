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

  it("keeps the description and drops the icon in the compact layout", () => {
    render(
      <SchedulingActivityRow
        description="Chicken & quinoa bowl"
        icon={<svg data-testid="icon" />}
        layout="compact"
        time="13:00"
        title="Lunch"
      />,
    );

    expect(screen.getByText("Chicken & quinoa bowl")).toBeTruthy();
    expect(screen.queryByTestId("icon")).toBeNull();
  });
});
