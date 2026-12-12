// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Label } from "../label/Label";
import { RadioButton } from "../radio-button";
import { RadioGroup, RadioGroupItem } from "./RadioGroup";

function Visibility({ onValueChange }: { onValueChange?: (value: string) => void }) {
  return (
    <RadioGroup aria-label="Visibility" defaultValue="public" onValueChange={onValueChange}>
      <div>
        <RadioGroupItem id="public" value="public" />
        <Label htmlFor="public">Public</Label>
      </div>
      <div>
        <RadioGroupItem id="unlisted" value="unlisted" />
        <Label htmlFor="unlisted">Unlisted</Label>
      </div>
      <div>
        <RadioGroupItem disabled id="password" value="password" />
        <Label htmlFor="password">Password protected</Label>
      </div>
    </RadioGroup>
  );
}

describe("RadioGroup", () => {
  afterEach(cleanup);

  it("uses the group selection, disabled state and form name for RadioButton options", () => {
    const change = vi.fn();
    render(
      <form aria-label="Settings">
        <RadioGroup defaultValue="public" name="visibility" onValueChange={change}>
          <RadioButton label="Public" value="public" />
          <RadioButton label="Unlisted" value="unlisted" />
          <RadioButton disabled label="Private" value="private" />
        </RadioGroup>
      </form>,
    );
    expect(screen.getByRole("radio", { checked: true, name: "Public" })).toBeTruthy();
    fireEvent.click(screen.getByText("Unlisted"));
    fireEvent.click(screen.getByText("Private"));
    expect(change.mock.calls).toEqual([["unlisted"]]);
    expect(screen.getByRole("radio", { checked: true, name: "Unlisted" })).toBeTruthy();
    expect(new FormData(screen.getByRole<HTMLFormElement>("form")).getAll("visibility")).toEqual([
      "unlisted",
    ]);
  });

  it("checks the default option and names each radio through its label", () => {
    render(<Visibility />);
    expect(screen.getByRole("radiogroup", { name: "Visibility" })).toBeTruthy();
    expect(screen.getByRole("radio", { name: "Public" }).getAttribute("aria-checked")).toBe("true");
  });

  it("selects an option on click and reports the value", () => {
    const onValueChange = vi.fn();
    render(<Visibility onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "Unlisted" }));
    expect(onValueChange).toHaveBeenCalledWith("unlisted");
  });

  it("does not select a disabled option", () => {
    const onValueChange = vi.fn();
    render(<Visibility onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "Password protected" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
