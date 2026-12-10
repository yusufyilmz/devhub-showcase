// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { RadioButton } from "./RadioButton";

describe("RadioButton", () => {
  afterEach(cleanup);

  it("names the native radio through its visible label", () => {
    render(<RadioButton label="Public" name="visibility" value="public" />);
    const radio = screen.getByRole("radio", { name: "Public" });
    expect(radio.getAttribute("name")).toBe("visibility");
    expect(radio.getAttribute("value")).toBe("public");
  });

  it("calls onToggle when chosen", () => {
    const onToggle = vi.fn();
    render(
      <RadioButton
        isChecked={false}
        label="Public"
        name="visibility"
        onToggle={onToggle}
        value="public"
      />,
    );
    fireEvent.click(screen.getByRole("radio", { name: "Public" }));
    expect(onToggle).toHaveBeenCalledOnce();
  });

  it("reflects the controlled checked state", () => {
    render(<RadioButton isChecked label="Public" name="visibility" value="public" />);
    expect((screen.getByRole("radio", { name: "Public" }) as HTMLInputElement).checked).toBe(true);
  });

  it("is disabled when asked", () => {
    render(<RadioButton disabled label="Unlisted" name="visibility" value="unlisted" />);
    expect(screen.getByRole("radio", { name: "Unlisted" }).hasAttribute("disabled")).toBe(true);
  });
});
