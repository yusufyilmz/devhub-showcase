// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { AccordionCollection } from "./AccordionCollection";

afterEach(cleanup);

const items = [
  { content: "Yes. Start with one goal.", id: "small", title: "Can we start small?" },
  { content: "We work in weekly reviews.", id: "work", title: "How do we work together?" },
  { content: "Source files and a short report.", id: "receive", title: "What will I receive?" },
];

describe("AccordionCollection", () => {
  it("renders a named region with one trigger per item, all closed by default", () => {
    render(<AccordionCollection items={items} label="Questions" />);

    expect(screen.getByRole("region", { name: "Questions" })).toBeTruthy();
    expect(screen.getAllByRole("button")).toHaveLength(3);
    expect(screen.queryByText("Yes. Start with one goal.")).toBeNull();
  });

  it("opens only the item named by defaultOpenItemId", () => {
    render(<AccordionCollection defaultOpenItemId="work" items={items} label="Questions" />);

    expect(screen.getByText("We work in weekly reviews.")).toBeTruthy();
    expect(screen.queryByText("Yes. Start with one goal.")).toBeNull();
  });

  it("keeps each item's open state independent", () => {
    render(<AccordionCollection items={items} label="Questions" />);

    fireEvent.click(screen.getByRole("button", { name: "Can we start small?" }));
    fireEvent.click(screen.getByRole("button", { name: "What will I receive?" }));

    expect(screen.getByText("Yes. Start with one goal.")).toBeTruthy();
    expect(screen.getByText("Source files and a short report.")).toBeTruthy();
  });

  it("numbers items in the numbered presentation", () => {
    render(<AccordionCollection items={items} label="Questions" presentation="numbered" />);

    expect(screen.getByText("01")).toBeTruthy();
    expect(screen.getByText("03")).toBeTruthy();
  });

  it("uses reveal cards in the reveal presentation, open from defaultOpenItemId", () => {
    render(
      <AccordionCollection
        defaultOpenItemId="work"
        items={items}
        label="Questions"
        presentation="reveal"
      />,
    );

    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
    expect(screen.getAllByRole("button", { name: "Show details" })).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Hide details" })).toBeTruthy();
  });

  it("renders nothing without items", () => {
    const { container } = render(<AccordionCollection items={[]} label="Questions" />);

    expect(container.querySelector("section")).toBeNull();
  });
});
