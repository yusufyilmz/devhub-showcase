// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { schedule } from "./planning.fixtures";
import { Reminders } from "./Reminders";

describe("Private reminder schedule", () => {
  afterEach(cleanup);
  it("requires both a change and a save handler before allowing edits", () => {
    const view = render(<Reminders {...schedule} onSave={vi.fn()} />);
    for (const props of [{ onChange: vi.fn() }, { onSave: vi.fn() }]) {
      view.rerender(<Reminders {...schedule} {...props} />);
      expect(
        screen.getAllByRole("switch").every((control) => control.hasAttribute("disabled")),
      ).toBe(true);
      expect(screen.getByRole("button", { name: "Save reminders" }).hasAttribute("disabled")).toBe(
        true,
      );
    }
  });

  it("sends changes by id with the entered local time and never mutates supplied reminders", () => {
    const onChange = vi.fn();
    render(<Reminders {...schedule} onChange={onChange} onSave={vi.fn()} />);
    const off = screen.getByRole("switch", { name: "Enable Check mail" });
    expect(off.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(off);
    expect(off.getAttribute("aria-checked")).toBe("false");
    fireEvent.change(screen.getAllByLabelText("Time")[0]!, { target: { value: "11:45" } });
    fireEvent.change(screen.getAllByRole("textbox")[0]!, { target: { value: "Daily review" } });
    expect(onChange.mock.calls).toEqual([
      ["mail", { enabled: true }],
      ["review", { time: "11:45" }],
      ["review", { title: "Daily review" }],
    ]);
    expect(screen.getAllByRole("combobox")).toHaveLength(2);
  });

  it("retains the controlled schedule for retry and disables changes while saving", async () => {
    const onSave = vi
      .fn()
      .mockRejectedValueOnce(new Error("internal"))
      .mockResolvedValue(undefined);
    render(<Reminders {...schedule} onChange={vi.fn()} onSave={onSave} />);
    const save = screen.getByRole("button", { name: "Save reminders" });
    fireEvent.click(save);
    expect(screen.getAllByRole("switch")[0]?.hasAttribute("disabled")).toBe(true);
    expect((await screen.findByRole("alert")).textContent).toBe(schedule.labels.saveFailed);
    fireEvent.click(save);
    await waitFor(() => expect(screen.queryByRole("alert")).toBeNull());
    expect(onSave).toHaveBeenCalledTimes(2);
  });
});
