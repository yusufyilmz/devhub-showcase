// @vitest-environment jsdom

import { useState } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ToggleGroup } from "./ToggleGroup";

const options = [
  { label: "Left", value: "left" },
  { label: "Center", value: "center" },
  { disabled: true, label: "Right", value: "right" },
];

function Controlled({ onChange }: { onChange: (value: string) => void }) {
  const [value, setValue] = useState("left");
  return (
    <ToggleGroup
      aria-label="Alignment"
      onValueChange={(next) => {
        setValue(next);
        onChange(next);
      }}
      options={options}
      value={value}
    />
  );
}

describe("ToggleGroup", () => {
  afterEach(cleanup);

  it("exposes a labelled group with one pressed option", () => {
    render(<ToggleGroup aria-label="Alignment" options={options} value="center" />);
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
    render(<ToggleGroup aria-label="Alignment" onValueChange={onChange} options={options} />);
    const right = screen.getByRole("button", { name: "Right" });
    expect(right.hasAttribute("disabled")).toBe(true);
    fireEvent.click(right);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("moves focus with the arrow keys", () => {
    render(<ToggleGroup aria-label="Alignment" options={options} value="left" />);
    const left = screen.getByRole("button", { name: "Left" });
    left.focus();
    fireEvent.keyDown(left, { key: "ArrowRight" });
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Center" }));
    fireEvent.keyDown(document.activeElement as Element, { key: "ArrowLeft" });
    expect(document.activeElement).toBe(left);
  });
});
