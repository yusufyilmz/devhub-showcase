// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { OptionSelectorOption } from "./OptionSelectorOption";

describe("OptionSelectorOption", () => {
  afterEach(cleanup);

  it("is a native radio named by its label", () => {
    render(<OptionSelectorOption label="Tomato" name="colour" value="tomato" />);
    const radio = screen.getByRole("radio", { name: "Tomato" });
    expect(radio.getAttribute("name")).toBe("colour");
    expect(radio.getAttribute("value")).toBe("tomato");
    expect(radio).toHaveProperty("checked", false);
  });

  it("reports its value when it becomes checked", () => {
    const onValueChange = vi.fn();
    render(
      <OptionSelectorOption
        label="Tomato"
        name="colour"
        onValueChange={onValueChange}
        value="tomato"
      />,
    );
    fireEvent.click(screen.getByRole("radio", { name: "Tomato" }));
    expect(onValueChange).toHaveBeenCalledWith("tomato");
  });

  it("cannot be chosen when unavailable", () => {
    const onValueChange = vi.fn();
    render(
      <OptionSelectorOption
        disabled
        label="Lemon"
        name="colour"
        onValueChange={onValueChange}
        value="lemon"
      />,
    );
    const radio = screen.getByRole("radio", { name: "Lemon" });
    expect(radio).toHaveProperty("disabled", true);
    fireEvent.click(radio);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("shows a swatch in the given colour without exposing it to assistive technology", () => {
    const { container } = render(
      <OptionSelectorOption label="Pea" name="colour" swatch="#6cad82" value="pea" />,
    );
    const swatch = container.querySelector("[data-slot='product-option-swatch']");
    expect(swatch?.getAttribute("aria-hidden")).toBe("true");
    expect((swatch as HTMLElement | null)?.style.backgroundColor).toBe("rgb(108, 173, 130)");
  });
});
