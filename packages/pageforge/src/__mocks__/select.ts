import { fireEvent, screen } from "@testing-library/react";
import { vi } from "vitest";

/** Exercise the real select trigger and portalled listbox with a keyboard in jsdom. */
export function chooseOption(label: string | RegExp, option: string | RegExp) {
  // Radix scrolls the active option into view. jsdom has no layout engine.
  Element.prototype.scrollIntoView ??= vi.fn();
  fireEvent.keyDown(screen.getByRole("combobox", { name: label }), { key: "ArrowDown" });
  fireEvent.keyDown(screen.getByRole("option", { name: option }), { key: "Enter" });
}
