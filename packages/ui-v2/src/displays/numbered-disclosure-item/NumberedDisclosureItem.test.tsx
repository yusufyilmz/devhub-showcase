// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NumberedDisclosureItem } from "./NumberedDisclosureItem";

afterEach(cleanup);

const props = {
  answer: "A focused design sprint usually takes two weeks.",
  number: "01",
  question: "How long does a project take?",
};

describe("NumberedDisclosureItem", () => {
  it("shows the number and question, with the answer hidden", () => {
    render(<NumberedDisclosureItem {...props} />);

    expect(screen.getByText("01")).toBeTruthy();
    expect(screen.getByRole("button", { name: /How long does a project take\?/ })).toBeTruthy();
    expect(screen.queryByText(props.answer)).toBeNull();
  });

  it("toggles the answer and aria-expanded when pressed", () => {
    render(<NumberedDisclosureItem {...props} />);

    const trigger = screen.getByRole("button", { name: /How long does a project take\?/ });
    fireEvent.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText(props.answer)).toBeTruthy();
  });

  it("reports changes when controlled", () => {
    const onOpenChange = vi.fn();
    render(<NumberedDisclosureItem {...props} onOpenChange={onOpenChange} open />);

    fireEvent.click(screen.getByRole("button", { name: /How long does a project take\?/ }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByText(props.answer)).toBeTruthy();
  });
});
