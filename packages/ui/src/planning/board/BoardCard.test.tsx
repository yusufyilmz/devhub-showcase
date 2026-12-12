// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BoardCard, TrelloCard } from "./BoardCard";

describe("BoardCard", () => {
  afterEach(cleanup);

  it("reports selection separately from checklist changes and synchronizes progress", () => {
    const select = vi.fn();
    const check = vi.fn();
    render(
      <BoardCard
        checklist={[
          { checked: true, id: "one", title: "Book" },
          { checked: false, id: "two", title: "Pay" },
        ]}
        layout="detailed"
        onChecklistChange={check}
        onSelectedChange={select}
        state="selected"
        title="Dinner"
      />,
    );
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("50");
    fireEvent.click(screen.getByRole("checkbox", { name: "Pay" }));
    expect(check).toHaveBeenCalledWith("two", true);
    expect(select).not.toHaveBeenCalled();
    const trigger = screen.getByRole("button", { name: "Dinner" });
    expect(trigger.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(trigger);
    expect(select).toHaveBeenCalledWith(false);
  });

  it("keeps activity counts accessible, including zero, and locks controls during pickup", () => {
    render(
      <BoardCard
        assignee={{ initials: "AL", name: "Ada Lee" }}
        attachmentCount={1}
        checklist={[{ checked: false, id: "a", title: "Confirm" }]}
        commentCount={0}
        labels={["Booking", "Priority"]}
        layout="detailed"
        moveTargets={[{ id: "done", title: "Done" }]}
        onChecklistChange={vi.fn()}
        onMove={vi.fn()}
        state="moving"
        title="Dinner"
      />,
    );
    expect(screen.getByRole("img", { name: "Assigned to Ada Lee" })).toBeTruthy();
    expect(screen.getByText("1 attachment")).toBeTruthy();
    expect(screen.getByText("0 comments")).toBeTruthy();
    expect(screen.getByText("Priority").getAttribute("data-variant")).toBe("secondary");
    expect(screen.getByRole("button").hasAttribute("disabled")).toBe(true);
    expect(screen.getByRole("checkbox").hasAttribute("disabled")).toBe(true);
  });

  it.each(["standard", "compact", "detailed"] as const)(
    "keeps the %s move action separate from the labels",
    (layout) => {
      render(
        <BoardCard
          labels={["Booking", "Priority"]}
          layout={layout}
          moveTargets={[{ id: "done", title: "Done" }]}
          onMove={vi.fn()}
          title="Dinner"
        />,
      );
      const move = screen.getByRole("button", { name: "Move Dinner" });
      expect(move.title).toBe("Move card");
      expect(move.textContent).toBe("");
      expect(screen.getByText("Booking").parentElement).toBe(
        screen.getByText("Priority").parentElement,
      );
    },
  );

  it("cancels a move without changing columns and excludes the current list", () => {
    const move = vi.fn();
    render(
      <BoardCard
        currentColumnId="doing"
        layout="detailed"
        moveTargets={[
          { id: "doing", title: "Doing" },
          { id: "done", title: "Done" },
        ]}
        onMove={move}
        state="move-open"
        title="Dinner"
      />,
    );
    expect(
      screen.getByRole("button", { name: /Doing · current list/ }).hasAttribute("disabled"),
    ).toBe(true);
    fireEvent.keyDown(screen.getByRole("button", { name: "Done" }), { key: "Escape" });
    const trigger = screen.getByRole("button", { name: "Move Dinner" });
    expect(document.activeElement).toBe(trigger);
    expect(move).not.toHaveBeenCalled();
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(move).toHaveBeenCalledWith("done");
  });

  it("reports checklist changes by ID and derives progress from the host values", () => {
    const change = vi.fn();
    const items = [
      { checked: true, id: "count", title: "Confirm guest count" },
      { checked: false, id: "send", title: "Send confirmation" },
    ];
    const view = render(
      <BoardCard
        checklist={items}
        due="Due Friday"
        labels={["Booking"]}
        onChecklistChange={change}
        title="Dinner"
      />,
    );
    expect(screen.getByText("Booking")).toBeTruthy();
    expect(screen.getByText("Due Friday")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "Send confirmation" }));
    expect(change).toHaveBeenCalledWith("send", true);
    expect(screen.getByText("1/2 complete")).toBeTruthy();
    view.rerender(
      <BoardCard checklist={items.map((item) => ({ ...item, checked: true }))} title="Dinner" />,
    );
    expect(screen.getByText("2/2 complete")).toBeTruthy();
    expect(
      screen.getByRole("checkbox", { name: "Send confirmation" }).hasAttribute("disabled"),
    ).toBe(true);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("omits empty checklist summaries and menus without destinations", () => {
    render(<BoardCard checklist={[]} moveTargets={[]} onMove={vi.fn()} title="Dinner" />);
    expect(screen.queryByText(/complete/)).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("shows the title and meta and reports its state", () => {
    render(<BoardCard meta="Due Friday" state="focused" title="Confirm Friday booking" />);
    const card = screen.getByRole("article");
    expect(screen.getByText("Confirm Friday booking")).toBeTruthy();
    expect(screen.getByText("Due Friday")).toBeTruthy();
    expect(card.getAttribute("data-state")).toBe("focused");
    expect(card.className).toContain("border-ring");
  });

  it("marks a moving card without fading the text", () => {
    render(<BoardCard state="moving" title="Confirm Friday booking" />);
    const card = screen.getByRole("article");
    expect(card.className).toContain("shadow-lg");
    expect(card.className).toContain("bg-card/60");
    expect(card.className).not.toMatch(/opacity-\d/);
  });
});

describe("TrelloCard", () => {
  afterEach(cleanup);

  it("shows the description unless the host turns it off", () => {
    const { rerender } = render(
      <TrelloCard description="Source and status" title="Add calendar filters" />,
    );
    expect(screen.getByRole("article").getAttribute("data-layout")).toBe("compact");
    expect(screen.getByText("Source and status")).toBeTruthy();

    rerender(
      <TrelloCard
        description="Source and status"
        showDescription={false}
        title="Add calendar filters"
      />,
    );
    expect(screen.getByText("Add calendar filters")).toBeTruthy();
    expect(screen.queryByText("Source and status")).toBeNull();
  });
});
