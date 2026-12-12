// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BoardColumn } from "./BoardColumn";

describe("BoardColumn", () => {
  afterEach(cleanup);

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
    expect(screen.queryByText("Hidden card")).toBeNull();
  });
});
