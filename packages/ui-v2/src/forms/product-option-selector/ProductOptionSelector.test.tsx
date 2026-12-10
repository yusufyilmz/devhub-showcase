// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ProductOptionSelector } from "./ProductOptionSelector";

const colours = [
  { label: "Tomato", swatch: "#ea6852", value: "tomato" },
  { label: "Pea", swatch: "#6cad82", value: "pea" },
  { disabled: true, label: "Lemon", swatch: "#e8c654", value: "lemon" },
];

describe("ProductOptionSelector", () => {
  afterEach(cleanup);

  it("groups its options under the legend and description", () => {
    render(
      <ProductOptionSelector description="Choose a variant" label="Colour" options={colours} />,
    );
    const group = screen.getByRole("group", { name: "Colour" });
    expect(group.getAttribute("aria-describedby")).toBeTruthy();
    expect(screen.getAllByRole("radio")).toHaveLength(3);
  });

  it("shares one radio name across the options", () => {
    render(<ProductOptionSelector label="Colour" name="product-colour" options={colours} />);
    for (const radio of screen.getAllByRole("radio")) {
      expect(radio.getAttribute("name")).toBe("product-colour");
    }
  });

  it("reports the chosen value and keeps the controlled selection", () => {
    const onValueChange = vi.fn();
    render(
      <ProductOptionSelector
        label="Colour"
        onValueChange={onValueChange}
        options={colours}
        value="tomato"
      />,
    );
    expect(screen.getByRole("radio", { name: "Tomato" })).toHaveProperty("checked", true);
    fireEvent.click(screen.getByRole("radio", { name: "Pea" }));
    expect(onValueChange).toHaveBeenCalledWith("pea");
    expect(screen.getByRole("radio", { name: "Tomato" })).toHaveProperty("checked", true);
  });

  it("disables every option when the group is disabled", () => {
    render(<ProductOptionSelector disabled label="Colour" options={colours} />);
    for (const radio of screen.getAllByRole("radio")) {
      // A disabled fieldset disables its radios without setting their own property.
      expect(radio.matches(":disabled")).toBe(true);
    }
  });

  it("shows swatches only for the swatches variant", () => {
    const { container, rerender } = render(
      <ProductOptionSelector label="Colour" options={colours} variant="pills" />,
    );
    expect(container.querySelectorAll("[data-slot='product-option-swatch']")).toHaveLength(0);
    rerender(<ProductOptionSelector label="Colour" options={colours} variant="swatches" />);
    expect(container.querySelectorAll("[data-slot='product-option-swatch']")).toHaveLength(3);
  });
});
