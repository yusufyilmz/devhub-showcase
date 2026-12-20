// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ToggleGroup, ToggleGroupItem } from "./index";

describe("ToggleGroup", () => {
  afterEach(cleanup);

  it("supports one selection and clearing it", () => {
    const change = vi.fn();
    render(
      <ToggleGroup aria-label="Alignment" defaultValue="left" onValueChange={change} type="single">
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroup>,
    );
    expect(screen.getByRole("radiogroup", { name: "Alignment" })).toBeTruthy();
    const right = screen.getByRole("radio", { name: "Right" });
    fireEvent.click(right);
    expect(screen.getByRole("radio", { checked: true })).toBe(right);
    fireEvent.click(right);
    expect(change.mock.calls).toEqual([["right"], [""]]);
  });

  it("keeps independent selections and skips disabled items with arrows", async () => {
    const change = vi.fn();
    render(
      <ToggleGroup
        aria-label="Format"
        defaultValue={["bold"]}
        onValueChange={change}
        type="multiple"
      >
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem disabled value="italic">
          Italic
        </ToggleGroupItem>
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
      </ToggleGroup>,
    );
    const first = screen.getByRole("button", { name: "Bold" });
    const last = screen.getByRole("button", { name: "Underline" });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowRight" });
    await waitFor(() => expect(document.activeElement).toBe(last));
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(last);
    expect(change).toHaveBeenCalledWith(["bold", "underline"]);
    expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(2);
  });
});
