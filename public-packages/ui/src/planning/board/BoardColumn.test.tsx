// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BoardColumn, TrelloListColumn } from "./BoardColumn";

describe("BoardColumn", () => {
  afterEach(cleanup);

  it("uses a status tag and reports an unknown count while loading", () => {
    const { container } = render(
      <BoardColumn count={3} state="loading" status="success" title="Done" />,
    );
    expect(container.querySelector('[data-slot="tag"]')?.textContent).toBe("Done");
    expect(screen.getByText("…")).toBeTruthy();
    expect(screen.queryByText("3")).toBeNull();
  });

  it("creates a trimmed title, preserves existing cards and supports Escape", () => {
    const save = vi.fn();
    const cancel = vi.fn();
    render(
      <BoardColumn onCancelCreate={cancel} onCreateCard={save} state="creating" title="Doing">
        Existing
      </BoardColumn>,
    );
    expect(screen.getByText("Existing")).toBeTruthy();
    const input = screen.getByRole("textbox", { name: "Card title" });
    fireEvent.change(input, { target: { value: "  " } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(save).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: "  New task  " } });
    fireEvent.keyDown(input, { key: "Enter", shiftKey: true });
    expect(save).not.toHaveBeenCalled();
    fireEvent.keyDown(input, { key: "Enter" });
    expect(save).toHaveBeenCalledWith("New task");
    fireEvent.keyDown(input, { key: "Escape" });
    expect(cancel).toHaveBeenCalledOnce();
  });

  it("hides stale cards and add controls in empty creation and drop states", () => {
    const props = { children: "Stale", onAddCard: vi.fn(), title: "Doing" };
    const view = render(
      <BoardColumn
        {...props}
        onCancelCreate={vi.fn()}
        onCreateCard={vi.fn()}
        state="creating-empty"
      />,
    );
    expect(screen.getByRole("textbox")).toBeTruthy();
    expect(screen.queryByText("Stale")).toBeNull();
    view.rerender(<BoardColumn {...props} state="drop-target" />);
    expect(screen.getByText("Drop card here")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByText("Stale")).toBeNull();
  });

  it("shows its cards when filled and calls onAddCard from the add control", () => {
    const onAddCard = vi.fn();
    render(
      <BoardColumn onAddCard={onAddCard} title="Doing">
        <p>Confirm Friday booking</p>
      </BoardColumn>,
    );
    expect(screen.getByText("Confirm Friday booking")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add card" }));
    expect(onAddCard).toHaveBeenCalledTimes(1);
  });

  it("shows a status line instead of cards while loading", () => {
    render(
      <BoardColumn state="loading" title="Doing">
        <p>Hidden card</p>
      </BoardColumn>,
    );
    expect(screen.getByRole("status").textContent).toBe("Loading cards…");
    expect(screen.queryByRole("button", { name: "Add card" })).toBeNull();
    expect(screen.queryByText("Hidden card")).toBeNull();
  });
});

describe("TrelloListColumn", () => {
  afterEach(cleanup);

  it("only offers to add a card when the host handles it", () => {
    const add = vi.fn();
    const view = render(<TrelloListColumn title="Backlog" />);
    expect(screen.queryByRole("button")).toBeNull();
    view.rerender(<TrelloListColumn onAddCard={add} title="Backlog" />);
    fireEvent.click(screen.getByRole("button", { name: "Add card" }));
    expect(add).toHaveBeenCalledOnce();
  });

  it("shows the list title, its count and its cards", () => {
    render(
      <TrelloListColumn count={3} title="Backlog">
        <p>Add calendar filters</p>
      </TrelloListColumn>,
    );
    expect(screen.getByRole("heading", { name: "Backlog" })).toBeTruthy();
    expect(screen.getByText("3")).toBeTruthy();
    expect(screen.getByText("Add calendar filters")).toBeTruthy();
  });

  it("hides the count badge when no count is given", () => {
    const { container } = render(<TrelloListColumn title="Done" />);
    expect(container.querySelector("[data-slot='badge']")).toBeNull();
  });
});
