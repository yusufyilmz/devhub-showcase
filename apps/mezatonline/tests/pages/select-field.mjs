import { fireEvent, screen } from "@testing-library/react";

export function openOptions(trigger) {
  // JSDOM has no layout or scrolling.
  Element.prototype.scrollIntoView ??= () => {};
  fireEvent.keyDown(trigger, { key: "Enter" });
  return screen.getByRole("listbox");
}

export function chooseOption(trigger, value) {
  const list = openOptions(trigger);
  fireEvent.keyDown(list.querySelector(`[data-value="${value}"]`), { key: "Enter" });
}
