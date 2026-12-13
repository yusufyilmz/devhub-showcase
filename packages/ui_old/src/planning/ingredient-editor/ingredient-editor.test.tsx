import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { LocaleProvider } from "@shared/i18n/react";
import type { MealIngredient } from "@shared/types";

import { IngredientEditor } from "./ingredient-editor";

const ingredient: MealIngredient = {
  groupId: "rice",
  id: "rice",
  ingredientKey: "rice",
  isChoice: false,
  mealTaskId: "dinner",
  name: "Rice",
  note: "",
  optional: false,
  position: 0,
  quantityMax: 100,
  quantityMin: 50,
  unit: "g",
};

describe("IngredientEditor", () => {
  it("keeps the quantity range valid and clears both bounds for an unknown quantity", () => {
    const onChange = vi.fn();
    render(<IngredientEditor items={[ingredient]} mealTaskId="dinner" onChange={onChange} />);

    const minimum = screen.getByRole("spinbutton", { name: "Minimum" });
    fireEvent.change(minimum, { target: { value: "125" } });
    expect(onChange).toHaveBeenLastCalledWith([
      { ...ingredient, quantityMax: 125, quantityMin: 125 },
    ]);
    fireEvent.change(minimum, { target: { value: "" } });
    expect(onChange).toHaveBeenLastCalledWith([
      { ...ingredient, quantityMax: null, quantityMin: null },
    ]);
  });

  it("localizes the removal control and reports the changed list", () => {
    const onChange = vi.fn();
    render(
      <LocaleProvider locale="tr">
        <IngredientEditor items={[ingredient]} mealTaskId="dinner" onChange={onChange} />
      </LocaleProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Rice malzemesini kaldır" }));
    expect(onChange).toHaveBeenCalledWith([]);
  });
});
