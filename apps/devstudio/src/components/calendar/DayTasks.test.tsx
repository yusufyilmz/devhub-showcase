// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { StudioTask } from "../../types/calendar/contracts";
import { DayTasks } from "./DayTasks";

const task: StudioTask = {
  completed: false,
  date: "2026-12-19",
  description: "Keep",
  id: "one",
  revision: 7,
  source: "studio",
  time: "12:20",
  title: "Outline",
  type: "task",
};
describe("Calendar inline editing", () => {
  afterEach(cleanup);
  it("preserves time, notes and revision and excludes other days", async () => {
    const mutate = vi.fn().mockResolvedValue(true);
    render(
      <DayTasks
        date={task.date}
        mutate={mutate}
        tasks={[task, { ...task, date: "2026-12-20", id: "two", title: "Later" }]}
      />,
    );
    expect(screen.queryByText("Later")).toBeNull();
    fireEvent.click(screen.getByRole("checkbox"));
    await waitFor(() =>
      expect(mutate).toHaveBeenCalledWith({
        action: "update",
        draft: {
          completed: true,
          date: task.date,
          description: "Keep",
          time: "12:20",
          title: "Outline",
        },
        id: task.id,
        revision: 7,
      }),
    );
  });
  it("keeps a failed quick add and retries only on request", async () => {
    const mutate = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
    render(<DayTasks date={task.date} mutate={mutate} tasks={[]} />);
    const field = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(field, { target: { value: "  Pack  " } });
    const send = screen.getByRole("button", { name: "Quick add" });
    fireEvent.click(send);
    await screen.findByRole("alert");
    expect(field.value.trim()).toBe("Pack");
    fireEvent.click(send);
    await waitFor(() => expect(field.value).toBe(""));
    expect(mutate).toHaveBeenCalledTimes(2);
    expect(mutate).toHaveBeenLastCalledWith({
      action: "create",
      draft: { completed: false, date: task.date, description: "", time: null, title: "Pack" },
    });
  });
  it("closes a stale rename when a newer revision arrives", () => {
    const mutate = vi.fn();
    const view = render(<DayTasks date={task.date} mutate={mutate} tasks={[task]} />);
    fireEvent.click(screen.getByRole("button", { name: "Rename Outline" }));
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Old draft" } });
    view.rerender(
      <DayTasks
        date={task.date}
        mutate={mutate}
        tasks={[{ ...task, revision: 8, title: "Newer title" }]}
      />,
    );
    expect(screen.queryByRole("button", { name: "Save changes" })).toBeNull();
    expect(screen.getByRole("button", { name: "Rename Newer title" })).toBeTruthy();
    expect(mutate).not.toHaveBeenCalled();
  });
});
