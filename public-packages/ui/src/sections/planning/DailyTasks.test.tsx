// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DailyTasks, TaskEntry } from "./DailyTasks";
import { planner } from "./planning.fixtures";

describe("Private daily tasks", () => {
  afterEach(cleanup);

  it("keeps a failed quick add for retry but never carries it to another task", async () => {
    const onSave = vi.fn().mockRejectedValueOnce(new Error("Fixture failure"));
    const view = render(<TaskEntry labels={planner.labels} onSave={onSave} />);
    const field = () => screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(field(), { target: { value: "Private draft" } });
    fireEvent.click(screen.getByRole("button", { name: "Add task" }));
    await screen.findByRole("alert");
    expect(field().value).toBe("Private draft");
    view.rerender(<TaskEntry item={planner.items[0]} labels={planner.labels} onSave={onSave} />);
    expect(field().value).toBe("Draft agenda");
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("keeps unavailable controls disabled and shows the host's checked, pending and mixed states", () => {
    render(<DailyTasks {...planner} />);
    const rows = screen.getAllByRole("checkbox");
    expect(rows.map((row) => row.getAttribute("aria-checked"))).toEqual(["false", "true", "mixed"]);
    for (const row of rows) expect(row.hasAttribute("disabled")).toBe(true);
    expect(screen.getByRole("textbox").hasAttribute("disabled")).toBe(true);
    expect(screen.getByRole("button", { name: "Edit Draft agenda" }).hasAttribute("disabled")).toBe(
      true,
    );
  });

  it("leaves completion controlled by the owner and requests boolean changes", () => {
    const onToggle = vi.fn();
    render(<DailyTasks {...planner} onToggle={onToggle} />);
    for (const row of screen.getAllByRole("checkbox")) fireEvent.click(row);
    expect(onToggle.mock.calls).toEqual([
      ["agenda", true],
      ["room", false],
      ["notes", true],
    ]);
    expect(screen.getAllByRole("checkbox")[0]?.getAttribute("aria-checked")).toBe("false");
  });

  it("preserves quick-add text while editing, retries inline failures and restores focus", async () => {
    const onSave = vi.fn().mockRejectedValueOnce(new Error("opaque")).mockResolvedValue(undefined);
    render(<DailyTasks {...planner} onSave={onSave} />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "  Ship sample  " } });
    fireEvent.click(screen.getByRole("button", { name: "Edit Draft agenda" }));
    const input = screen.getByRole("textbox");
    expect(document.activeElement).toBe(input);
    fireEvent.change(input, { target: { value: "  Review agenda " } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect((await screen.findByRole("alert")).textContent).toBe(planner.labels.saveFailed);
    expect((input as HTMLInputElement).value).toBe("  Review agenda ");
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByRole("button", { name: "Edit Draft agenda" }),
      ),
    );
    expect(onSave.mock.calls).toEqual([
      ["Review agenda", "agenda"],
      ["Review agenda", "agenda"],
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Add task" }));
    expect(onSave).toHaveBeenLastCalledWith("Ship sample", undefined);
    await waitFor(() => expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(""));
  });

  it("locks duplicate submissions until the host succeeds and allows cancelling with Escape", async () => {
    const pending = Promise.withResolvers<void>();
    const onSave = vi.fn(() => pending.promise);
    render(<DailyTasks {...planner} onSave={onSave} />);
    fireEvent.click(screen.getByRole("button", { name: "Edit Draft agenda" }));
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Escape" });
    expect(onSave).not.toHaveBeenCalled();
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "Archive" } });
    fireEvent.click(screen.getByRole("button", { name: "Add task" }));
    expect(input.hasAttribute("readonly")).toBe(true);
    fireEvent.submit(screen.getByRole("form"));
    expect(onSave).toHaveBeenCalledOnce();
    pending.resolve();
    await waitFor(() => expect(input.hasAttribute("readonly")).toBe(false));
  });
});
