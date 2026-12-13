// @vitest-environment jsdom

import { useState } from "react";

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SegmentedControl } from "./SegmentedControl";

const leftOption = { label: "Left", value: "left" };
const centerOption = { label: "Center", value: "center" };
const rightOption = { disabled: true, label: "Right", value: "right" };
const options = [leftOption, centerOption, rightOption];

function Controlled({ onChange }: { onChange: (value: string) => void }) {
  const [value, setValue] = useState("left");
  return (
    <SegmentedControl
      aria-label="Alignment"
      onValueChange={(next) => {
        setValue(next);
        onChange(next);
      }}
      options={options}
      presentation="toggle-group"
      value={value}
    />
  );
}

describe("SegmentedControl toggle-group presentation", () => {
  afterEach(cleanup);

  it("exposes a labelled group with one pressed option", () => {
    render(
      <SegmentedControl
        aria-label="Alignment"
        options={options}
        presentation="toggle-group"
        value="center"
      />,
    );
    expect(screen.getByRole("group", { name: "Alignment" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Center" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
    expect(screen.getByRole("button", { name: "Left" }).getAttribute("aria-pressed")).toBe("false");
  });

  it("selects a single option and never deselects the current one", () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Left" }));
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Center" }));
    expect(onChange).toHaveBeenCalledWith("center");
    expect(screen.getByRole("button", { name: "Center" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
    expect(screen.getByRole("button", { name: "Left" }).getAttribute("aria-pressed")).toBe("false");
  });

  it("does not select disabled options", () => {
    const onChange = vi.fn();
    render(
      <SegmentedControl
        aria-label="Alignment"
        onValueChange={onChange}
        options={options}
        presentation="toggle-group"
      />,
    );
    const right = screen.getByRole("button", { name: "Right" });
    expect(right.hasAttribute("disabled")).toBe(true);
    fireEvent.click(right);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("moves focus with the arrow keys", async () => {
    render(
      <SegmentedControl
        aria-label="Alignment"
        options={options}
        presentation="toggle-group"
        value="left"
      />,
    );
    const left = screen.getByRole("button", { name: "Left" });
    left.focus();
    fireEvent.keyDown(left, { key: "ArrowRight" });
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole("button", { name: "Center" })),
    );
    fireEvent.keyDown(document.activeElement as Element, { key: "ArrowLeft" });
    await waitFor(() => expect(document.activeElement).toBe(left));
  });

  it.each(["right", "missing"])("uses an enabled tab stop when the value is %s", (value) => {
    render(
      <SegmentedControl
        aria-label="Alignment"
        options={[rightOption, leftOption, centerOption]}
        presentation="toggle-group"
        value={value}
      />,
    );
    expect(screen.getByRole("button", { name: "Right" }).tabIndex).toBe(-1);
    const group = screen.getByRole("group", { name: "Alignment" });
    expect(group.tabIndex).toBe(0);
    group.focus();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Left" }));
  });
});
