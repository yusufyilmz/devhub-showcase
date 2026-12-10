// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ScrollProcess, scrollProcessPinnedQuery } from "./ScrollProcess";

const reducedQuery = "(prefers-reduced-motion: reduce)";

function stubMedia({ pinned, reduced }: { pinned: boolean; reduced: boolean }) {
  window.matchMedia = vi.fn((query: string) => ({
    addEventListener: vi.fn(),
    addListener: vi.fn(),
    dispatchEvent: vi.fn(),
    matches: query === scrollProcessPinnedQuery ? pinned : query === reducedQuery ? reduced : false,
    media: query,
    onchange: null,
    removeEventListener: vi.fn(),
    removeListener: vi.fn(),
  })) as unknown as typeof window.matchMedia;
}

const steps = [
  { description: "Choose a starting template.", id: "select", title: "Select" },
  { description: "Put the sections in order.", id: "arrange", title: "Arrange" },
  { description: "Add your content and brand.", id: "make", title: "Make it yours" },
];

describe("ScrollProcess", () => {
  beforeEach(() => {
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  });
  afterEach(cleanup);

  it("keeps a step selected when later steps are removed", () => {
    stubMedia({ pinned: true, reduced: false });
    const { rerender } = render(<ScrollProcess defaultStep={2} label="How to" steps={steps} />);

    rerender(<ScrollProcess defaultStep={2} label="How to" steps={steps.slice(0, 2)} />);

    expect(screen.getByRole("heading", { level: 3 }).textContent).toBe("Arrange");
    expect(screen.getByText("Step 2 of 2")).toBeTruthy();
  });

  it("uses the host's counter text", () => {
    stubMedia({ pinned: true, reduced: false });
    render(
      <ScrollProcess
        formatCounter={(current, total) => `Adım ${current} / ${total}`}
        label="How to"
        steps={steps}
      />,
    );

    expect(screen.getByText("Adım 1 / 3")).toBeTruthy();
  });

  it("renders nothing without steps", () => {
    stubMedia({ pinned: true, reduced: false });
    const { container } = render(<ScrollProcess label="How to" steps={[]} />);
    expect(container.innerHTML).toBe("");
  });

  it("lists every step in order without a navigator when motion is reduced", () => {
    stubMedia({ pinned: true, reduced: true });
    render(<ScrollProcess label="How to" steps={steps} />);

    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings.map((heading) => heading.textContent)).toEqual([
      "Select",
      "Arrange",
      "Make it yours",
    ]);
    expect(screen.getByText("Put the sections in order.")).toBeTruthy();
    expect(screen.queryByRole("navigation")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("shows a step navigator and only the active step's text when pinned", () => {
    stubMedia({ pinned: true, reduced: false });
    render(<ScrollProcess label="How to" steps={steps} />);

    const nav = screen.getByRole("navigation", { name: "How to" });
    const buttons = within(nav).getAllByRole("button");
    expect(buttons.map((button) => button.textContent)).toEqual([
      "Select",
      "Arrange",
      "Make it yours",
    ]);
    expect(buttons[0]?.getAttribute("aria-current")).toBe("step");
    expect(buttons[1]?.getAttribute("aria-current")).toBeNull();
    expect(screen.getByText("Choose a starting template.")).toBeTruthy();
    expect(screen.queryByText("Put the sections in order.")).toBeNull();
  });

  it("moves to a step when its navigator button is pressed and reports the change", () => {
    stubMedia({ pinned: true, reduced: false });
    const onStepChange = vi.fn();
    render(<ScrollProcess label="How to" onStepChange={onStepChange} steps={steps} />);

    fireEvent.click(screen.getByRole("button", { name: "Arrange" }));

    expect(onStepChange).toHaveBeenCalledWith(1);
    expect(screen.getByText("Put the sections in order.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Arrange" }).getAttribute("aria-current")).toBe(
      "step",
    );
    expect(window.scrollTo).toHaveBeenCalledTimes(1);
  });

  it("follows a controlled step and leaves the choice to the host", () => {
    stubMedia({ pinned: true, reduced: false });
    const onStepChange = vi.fn();
    render(<ScrollProcess label="How to" onStepChange={onStepChange} step={2} steps={steps} />);

    expect(screen.getByText("Add your content and brand.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Select" }));

    expect(onStepChange).toHaveBeenCalledWith(0);
    expect(screen.getByText("Add your content and brand.")).toBeTruthy();
  });

  it("stays static for a single step even when pinning is available", () => {
    stubMedia({ pinned: true, reduced: false });
    render(<ScrollProcess label="How to" steps={steps.slice(0, 1)} />);

    expect(screen.queryByRole("navigation")).toBeNull();
    expect(screen.getByRole("heading", { level: 3, name: "Select" })).toBeTruthy();
  });
});
