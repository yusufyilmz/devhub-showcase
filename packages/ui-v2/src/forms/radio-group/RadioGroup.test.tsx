// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Label } from "../label/Label";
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
