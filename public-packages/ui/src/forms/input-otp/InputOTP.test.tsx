// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { InputOTP } from "./InputOTP";

describe("InputOTP", () => {
  afterEach(cleanup);

  it("renders one slot per digit and fills them from the value", () => {
    const { container } = render(<InputOTP aria-label="Verification code" value="12" />);
    const slots = container.querySelectorAll("[data-slot='input-otp-slot']");
    expect(slots).toHaveLength(6);
    expect(slots[0]?.textContent).toBe("1");
    expect(slots[1]?.textContent).toBe("2");
  });

  it("reports the full code once every digit is entered", () => {
    const onChange = vi.fn();
    const onComplete = vi.fn();
    render(<InputOTP aria-label="Verification code" onChange={onChange} onComplete={onComplete} />);
    const input = screen.getByRole("textbox", { name: "Verification code" });
    fireEvent.change(input, { target: { value: "123456" } });
    expect(onChange).toHaveBeenLastCalledWith("123456");
    expect(onComplete).toHaveBeenCalledWith("123456");
  });

  it("uses a one-time-code autocomplete and marks invalid codes", () => {
    render(<InputOTP aria-label="Verification code" invalid />);
    const input = screen.getByRole("textbox", { name: "Verification code" });
    expect(input.getAttribute("autocomplete")).toBe("one-time-code");
    expect(input.getAttribute("aria-invalid")).toBe("true");
  });

  it("is disabled as a native input", () => {
    render(<InputOTP aria-label="Verification code" disabled />);
    expect(screen.getByRole("textbox", { name: "Verification code" })).toHaveProperty(
      "disabled",
      true,
    );
  });

  it("gives each slot its own border colour when colourful, and red when invalid", () => {
    const { container, rerender } = render(<InputOTP aria-label="Code" colorful />);
    const borders = () =>
      [...container.querySelectorAll('[data-slot="input-otp-slot"]')].map((slot) =>
        [...slot.classList].find((name) => name.startsWith("border-")),
      );
    expect(new Set(borders()).size).toBe(6);

    rerender(<InputOTP aria-label="Code" colorful invalid />);
    expect(new Set(borders())).toEqual(new Set(["border-destructive"]));
  });
});
