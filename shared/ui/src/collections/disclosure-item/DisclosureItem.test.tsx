// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DisclosureItem } from "./DisclosureItem";

afterEach(cleanup);

const question = "Can we start with a small project?";
const answer = "Yes. Start with one clear goal.";

describe("DisclosureItem", () => {
  it("keeps a chapter's title and answer separate from the numbered FAQ card", () => {
    const view = render(
      <DisclosureItem presentation="standalone" title={question}>
        {answer}
      </DisclosureItem>,
    );
    expect(screen.getByRole("button").dataset.slot).toBe("collapsible-trigger");
    view.rerender(
      <DisclosureItem number="04" presentation="chapter" title={question}>
        {answer}
      </DisclosureItem>,
    );
    const trigger = screen.getByRole("button", { name: /04.*Can we start/ });
    expect(trigger.classList.contains("numbered-question")).toBe(false);
    expect(trigger.closest('[data-presentation="chapter"]')?.classList.contains("bg-card")).toBe(
      false,
    );
    fireEvent.click(trigger);
    const panel = screen.getByRole("region", { name: /04.*Can we start/ });
    expect(panel.id).toBe(trigger.getAttribute("aria-controls"));
    expect(panel.textContent).toBe(answer);
  });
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

  it("shows the number and a smaller card when numbered", () => {
    render(
      <DisclosureItem number="01" presentation="numbered" title={question}>
        {answer}
      </DisclosureItem>,
    );

    expect(screen.getByText("01")).toBeTruthy();
    const trigger = screen.getByRole("button", { name: /Can we start/ });
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText(answer)).toBeTruthy();
    expect(trigger.parentElement?.className).toContain("@sm:p-xl");
  });

  it("renders a reveal card for the reveal presentation", () => {
    const onOpenChange = vi.fn();
    render(
      <DisclosureItem onOpenChange={onOpenChange} presentation="reveal" title={question}>
        {answer}
      </DisclosureItem>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Show details" }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });
});
