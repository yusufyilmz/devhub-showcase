// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DisclosureItem } from "./DisclosureItem";

afterEach(cleanup);

const question = "Can we start with a small project?";
const answer = "Yes. Start with one clear goal.";

describe("DisclosureItem", () => {
  it("starts closed and hides the answer", () => {
    render(<DisclosureItem title={question}>{answer}</DisclosureItem>);

    const trigger = screen.getByRole("button", { name: question });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText(answer)).toBeNull();
  });

  it("reveals the answer when the trigger is pressed", () => {
    render(<DisclosureItem title={question}>{answer}</DisclosureItem>);

    const trigger = screen.getByRole("button", { name: question });
    fireEvent.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText(answer)).toBeTruthy();
  });

  it("starts open with defaultOpen", () => {
    render(
      <DisclosureItem defaultOpen title={question}>
        {answer}
      </DisclosureItem>,
    );

    expect(screen.getByText(answer)).toBeTruthy();
  });

  it("reports changes and stays put when controlled", () => {
    const onOpenChange = vi.fn();
    render(
      <DisclosureItem onOpenChange={onOpenChange} open={false} title={question}>
        {answer}
      </DisclosureItem>,
    );

    fireEvent.click(screen.getByRole("button", { name: question }));

    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByText(answer)).toBeNull();
  });
});
