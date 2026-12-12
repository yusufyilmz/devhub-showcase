// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./Accordion";

afterEach(cleanup);

const items = (
  <>
    <AccordionItem value="one">
      <AccordionTrigger>How do I update my settings?</AccordionTrigger>
      <AccordionContent>Open your preferences to change what appears.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="two">
      <AccordionTrigger>Who can see my page?</AccordionTrigger>
      <AccordionContent>Only published pages are public.</AccordionContent>
    </AccordionItem>
  </>
);

function Example({ multiple = false }: { multiple?: boolean }) {
  return multiple ? (
    <Accordion type="multiple">{items}</Accordion>
  ) : (
    <Accordion collapsible type="single">
      {items}
    </Accordion>
  );
}

describe("Accordion", () => {
  it("reveals a section's content when its trigger is pressed", () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "How do I update my settings?" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Open your preferences to change what appears.")).toBeNull();
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Open your preferences to change what appears.")).toBeTruthy();
  });

  it("closes the open section when another opens in single mode", () => {
    render(<Example />);
    const first = screen.getByRole("button", { name: "How do I update my settings?" });
    const second = screen.getByRole("button", { name: "Who can see my page?" });
    fireEvent.click(first);
    fireEvent.click(second);
    expect(first.getAttribute("aria-expanded")).toBe("false");
    expect(second.getAttribute("aria-expanded")).toBe("true");
  });

  it("keeps several sections open in multiple mode", () => {
    render(<Example multiple />);
    const first = screen.getByRole("button", { name: "How do I update my settings?" });
    const second = screen.getByRole("button", { name: "Who can see my page?" });
    fireEvent.click(first);
    fireEvent.click(second);
    expect(first.getAttribute("aria-expanded")).toBe("true");
    expect(second.getAttribute("aria-expanded")).toBe("true");
  });

  it("moves between triggers with the arrow keys", () => {
    render(<Example />);
    const first = screen.getByRole("button", { name: "How do I update my settings?" });
    const second = screen.getByRole("button", { name: "Who can see my page?" });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowDown" });
    expect(document.activeElement).toBe(second);
    fireEvent.keyDown(second, { key: "Home" });
    expect(document.activeElement).toBe(first);
  });
});
