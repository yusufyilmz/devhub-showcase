// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SchedulingEvent } from "./SchedulingEvent";

describe("SchedulingEvent", () => {
  afterEach(cleanup);

  it("reports selection through onSelect", () => {
    const onSelect = vi.fn();
    render(<SchedulingEvent onSelect={onSelect} title="Design review" />);

    fireEvent.click(screen.getByRole("button", { name: "Design review" }));

    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("shows time and context only in the block presentation", () => {
    const { rerender } = render(
      <SchedulingEvent
        context="Project Atlas"
        presentation="chip"
        time="09:00–10:00"
        title="Design review"
      />,
    );
    expect(screen.queryByText("09:00–10:00")).toBeNull();

    rerender(
      <SchedulingEvent
        context="Project Atlas"
        presentation="block"
        time="09:00–10:00"
        title="Design review"
      />,
    );
    expect(screen.getByText("09:00–10:00")).toBeTruthy();
    expect(screen.getByText("Project Atlas")).toBeTruthy();
  });
});
