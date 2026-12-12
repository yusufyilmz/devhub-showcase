import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PalettePicker } from "./PalettePicker";

const options = [
  { color: "var(--clr-copper-14)", label: "Warm", value: "warm" },
  { color: "var(--clr-emerald-600)", label: "Fresh", value: "fresh" },
] as const;

describe("PalettePicker", () => {
  afterEach(cleanup);

  it("uses the supplied selection and reports the selected option", () => {
    const onChange = vi.fn();
    const props = { label: "Look", onChange, options };
    const view = render(<PalettePicker {...props} value="warm" />);
    const warm = screen.getByRole<HTMLInputElement>("radio", { name: "Warm" });
    const fresh = screen.getByRole<HTMLInputElement>("radio", { name: "Fresh" });

    expect(screen.getByRole("group", { name: "Look" })).toBeTruthy();
    expect(warm.checked).toBe(true);
    fireEvent.click(fresh);
    expect(onChange).toHaveBeenCalledWith("fresh");

    view.rerender(<PalettePicker {...props} value="fresh" />);
    expect(fresh.checked).toBe(true);
    expect(warm.checked).toBe(false);
  });

  it("gives separate instances independent radio groups", () => {
    render(
      <>
        <PalettePicker label="First" onChange={vi.fn()} options={options} value="warm" />
        <PalettePicker label="Second" onChange={vi.fn()} options={options} value="fresh" />
      </>,
    );

    const warmInputs = screen.getAllByRole<HTMLInputElement>("radio", { name: "Warm" });
    expect(warmInputs[0]?.name).not.toBe(warmInputs[1]?.name);
  });
});
