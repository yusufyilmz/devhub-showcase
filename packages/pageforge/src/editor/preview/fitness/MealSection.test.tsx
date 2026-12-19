// @vitest-environment jsdom
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MealSection } from "./MealSection";

const props = {
  access: "edit",
  emptyLabel: "No ingredients",
  items: [
    { checked: true, detail: "50 g", id: "a", title: "Oats" },
    { checked: "indeterminate", id: "b", title: "Milk" },
  ],
  labels: { logged: "Logged", markEaten: "Mark eaten", undo: "Undo" },
  logged: false,
  title: "Breakfast",
} as const;
describe("MealSection", () => {
  afterEach(cleanup);
  it("checks quantities and requests each change without changing the saved meal", () => {
    const onItemChange = vi.fn();
    const onLoggedChange = vi.fn();
    const { getByRole, rerender, queryByRole } = render(
      <MealSection {...props} onItemChange={onItemChange} onLoggedChange={onLoggedChange} />,
    );
    const oats = getByRole("checkbox", { description: "50 g", name: "Oats" });
    fireEvent.click(oats);
    fireEvent.click(getByRole("checkbox", { name: "Milk" }));
    expect(onItemChange.mock.calls).toEqual([
      ["a", false],
      ["b", true],
    ]);
    expect(oats.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(getByRole("button", { name: "Mark eaten" }));
    rerender(<MealSection {...props} logged onLoggedChange={onLoggedChange} />);
    expect(queryByRole("checkbox")).toBeNull();
    expect(getByRole("status").textContent).toBe("Logged");
    fireEvent.click(getByRole("button", { name: "Undo" }));
    expect(onLoggedChange.mock.calls).toEqual([[true], [false]]);
  });
  it("does not expose actions without callbacks, during a write or for missing data", () => {
    const onLoggedChange = vi.fn();
    const { getByRole, rerender, queryByRole, getByText } = render(<MealSection {...props} />);
    expect(getByRole("checkbox", { name: "Milk" }).matches(":disabled")).toBe(true);
    for (const state of [{ pending: true }, { access: "read" as const }]) {
      rerender(<MealSection {...props} {...state} logged onLoggedChange={onLoggedChange} />);
      fireEvent.click(getByRole("button", { name: "Undo" }));
    }
    expect(onLoggedChange).not.toHaveBeenCalled();
    rerender(<MealSection {...props} items={[]} />);
    expect(getByText(props.emptyLabel)).toBeTruthy();
    expect(queryByRole("button")).toBeNull();
  });
});
