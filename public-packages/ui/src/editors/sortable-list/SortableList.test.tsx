// @vitest-environment jsdom
import { useState } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { moveItem, SortableList } from "./index";

function Harness() {
  const [items, setItems] = useState([
    { id: "a", label: "About" },
    { id: "b", label: "Projects" },
  ]);
  return (
    <SortableList
      items={items}
      label="Sections"
      onChange={(ids) => setItems(ids.flatMap((id) => items.filter((item) => item.id === id)))}
    />
  );
}

function deferAnimationFrame() {
  let frame: FrameRequestCallback | undefined;
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    frame = callback;
    return 0;
  });
  return () => frame?.(0);
}

describe("SortableList", () => {
  beforeEach(() =>
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
      callback(0);
      return 0;
    }),
  );
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
  it("moves an item without mutating the original list or losing entries", () => {
    const original = ["a", "b", "c"];
    expect(moveItem(original, 2, 0)).toEqual(["c", "a", "b"]);
    expect(original).toEqual(["a", "b", "c"]);
    expect(moveItem(original, 0, 7)).toEqual(original);
    expect(moveItem([undefined, "b"], 0, 1)).toEqual(["b", undefined]);
  });
  it("supports keyboard and button reordering with announcements and boundary controls", () => {
    render(<Harness />);
    expect(screen.getByRole("button", { name: "Move About up" }).hasAttribute("disabled")).toBe(
      true,
    );
    fireEvent.keyDown(screen.getByRole("button", { name: "Reorder Projects" }), {
      key: "Home",
    });
    expect(screen.getAllByRole("listitem")[0]?.textContent).toContain("Projects");
    expect(screen.getByRole("status").textContent).toContain("Projects moved to position 1 of 2");
    fireEvent.click(screen.getByRole("button", { name: "Move About up" }));
    expect(screen.getAllByRole("listitem")[0]?.textContent).toContain("About");
    fireEvent.keyDown(screen.getByRole("button", { name: "Reorder About" }), {
      key: "ArrowUp",
    });
    expect(screen.getAllByRole("listitem")[0]?.textContent).toContain("About");
  });
  it("returns focus to the handle when a move disables the focused button", () => {
    const runFrame = deferAnimationFrame();
    render(<Harness />);
    const move = screen.getByRole("button", { name: "Move Projects up" });
    move.focus();
    fireEvent.click(move);
    expect(move.hasAttribute("disabled")).toBe(true);
    runFrame();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Reorder Projects" }));
  });
  it("does not steal focus when a later keyboard action already chose a control", () => {
    const runFrame = deferAnimationFrame();
    render(<Harness />);
    const move = screen.getByRole("button", { name: "Move Projects up" });
    move.focus();
    fireEvent.click(move);
    const next = screen.getByRole("button", { name: "Move About up" });
    next.focus();
    runFrame();
    expect(document.activeElement).toBe(next);
  });
});
