// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Agenda } from "./Agenda";

describe("Agenda", () => {
  afterEach(cleanup);

  it("lists the entries and calls onNewEvent when the user creates one", () => {
    const onNewEvent = vi.fn();
    render(
      <Agenda
        date="Wednesday, 9 December"
        entries={[{ id: "1", time: "09:00", title: "Design review" }]}
        onNewEvent={onNewEvent}
        title="Agenda"
      />,
    );
    expect(screen.getByRole("heading", { name: "Agenda" })).toBeTruthy();
    expect(screen.getByText("Design review")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "New event" }));
    expect(onNewEvent).toHaveBeenCalledTimes(1);
  });

  it("reports which entry was opened or completed", () => {
    const onOpenEntry = vi.fn();
    const onToggleEntry = vi.fn();
    render(
      <Agenda
        date="Wednesday, 9 December"
        entries={[
          { completable: false, id: "meet", time: "09:00", title: "Design review" },
          { id: "task", time: "16:00", title: "Send notes" },
        ]}
        onOpenEntry={onOpenEntry}
        onToggleEntry={onToggleEntry}
        title="Agenda"
      />,
    );
    expect(screen.getAllByRole("checkbox")).toHaveLength(1);
    fireEvent.click(screen.getByRole("checkbox", { name: "Mark Send notes complete" }));
    fireEvent.click(screen.getByRole("button", { name: "Open details: Design review" }));
    expect(onToggleEntry).toHaveBeenCalledWith("task", true);
    expect(onOpenEntry).toHaveBeenCalledWith("meet");
  });

  it("shows the empty label when there are no entries", () => {
    render(<Agenda date="Wednesday, 9 December" entries={[]} title="Agenda" />);
    expect(screen.getByRole("heading", { name: "Nothing planned" })).toBeTruthy();
  });
});
