// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SchedulingAgendaEntry } from "./SchedulingAgendaEntry";

describe("SchedulingAgendaEntry", () => {
  afterEach(cleanup);

  it("reports completion and opens details through its callbacks", () => {
    const onCompletedChange = vi.fn();
    const onOpen = vi.fn();
    render(
      <SchedulingAgendaEntry
        onCompletedChange={onCompletedChange}
        onOpen={onOpen}
        time="09:00"
        title="Design review"
      />,
    );

    fireEvent.click(screen.getByRole("checkbox", { name: "Mark Design review complete" }));
    fireEvent.click(screen.getByRole("button", { name: "Open details: Design review" }));

    expect(onCompletedChange).toHaveBeenCalledWith(true);
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it("hides the completion control in the read-only state", () => {
    render(<SchedulingAgendaEntry state="read-only" time="09:00" title="Design review" />);

    expect(screen.queryByRole("checkbox")).toBeNull();
  });

  it("marks a skipped entry without fading its text", () => {
    const { container } = render(
      <SchedulingAgendaEntry state="skipped" time="09:00" title="Design review" />,
    );
    expect(screen.getByText("Skipped")).toBeTruthy();
    expect(screen.getByText("Design review").className).toContain("text-muted-foreground");
    expect(container.firstElementChild?.className).not.toContain("opacity-");
  });
});
