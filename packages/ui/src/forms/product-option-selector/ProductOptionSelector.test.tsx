import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ProductOptionSelector } from "./ProductOptionSelector";

const options = [
  { label: "Tomato", value: "tomato" },
  { label: "Pea", value: "pea" },
  { disabled: true, label: "Lemon", value: "lemon" },
];

describe("ProductOptionSelector", () => {
  afterEach(cleanup);

  it("submits only the selected product option in a native form", () => {
    const { container } = render(
      <form>
        <ProductOptionSelector
          defaultValue="tomato"
          label="Colour"
          name="colour"
          options={options}
        />
      </form>,
    );
    const form = container.querySelector("form");
    expect(form).not.toBeNull();
    expect(screen.getByRole("group", { name: "Colour" })).toBeTruthy();
    expect(new FormData(form ?? undefined).getAll("colour")).toEqual(["tomato"]);
    fireEvent.click(screen.getByRole("radio", { name: "Pea" }));
    expect(new FormData(form ?? undefined).getAll("colour")).toEqual(["pea"]);
  });

  it("keeps unavailable options disabled and preserves the controlled selection", () => {
    const change = vi.fn();
    render(
      <ProductOptionSelector
        label="Colour"
        onValueChange={change}
        options={options}
        value="tomato"
      />,
    );
    const unavailable = screen.getByRole<HTMLInputElement>("radio", { name: "Lemon" });
    expect(unavailable.disabled).toBe(true);
    fireEvent.click(unavailable);
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("radio", { name: "Pea" }));
    expect(change).toHaveBeenCalledWith("pea");
    expect(screen.getByRole<HTMLInputElement>("radio", { name: "Tomato" }).checked).toBe(true);
  });

  it("keeps selectors without supplied names independent", () => {
    render(
      <>
        <ProductOptionSelector defaultValue="tomato" label="Primary colour" options={options} />
        <ProductOptionSelector defaultValue="pea" label="Secondary colour" options={options} />
      </>,
    );
    expect(screen.getAllByRole("radio", { checked: true })).toHaveLength(2);
  });
});
