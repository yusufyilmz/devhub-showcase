// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { RevealCard } from "./RevealCard";

afterEach(cleanup);

/** Folded details stay in the page for the animation, but are inert and hidden from readers. */
const isFolded = (element: HTMLElement) =>
  element.getAttribute("aria-hidden") === "true" && element.hasAttribute("inert");

const copy = {
  brief: "A short introduction",
  details: "The full story.",
  heading: "Case study",
};

describe("RevealCard", () => {
  it("names the disclosure by its subject when several cards share the page", () => {
    render(<RevealCard {...copy} subject="Case study" />);
    const toggle = screen.getByRole("button", { name: "Show details for Case study" });
    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Hide details for Case study" })).toBe(toggle);
  });

  it("keeps details hidden until the disclosure button is clicked", () => {
    const { container } = render(<RevealCard {...copy} />);
    const details = container.querySelector("[data-slot='reveal-card-details']") as HTMLElement;
    const button = screen.getByRole("button", { name: "Show details" });
    expect(isFolded(details)).toBe(true);
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(button.getAttribute("aria-controls")).toBe(details.id);

    fireEvent.click(button);
    expect(isFolded(details)).toBe(false);
    expect(screen.getByRole("button", { name: "Hide details" }).getAttribute("aria-expanded")).toBe(
      "true",
    );
  });

  it("reveals on keyboard focus and collapses when focus leaves the card", () => {
    const { container } = render(<RevealCard {...copy} />);
    const details = container.querySelector("[data-slot='reveal-card-details']") as HTMLElement;
    const button = screen.getByRole("button", { name: "Show details" });
    fireEvent.focus(button);
    expect(isFolded(details)).toBe(false);

    fireEvent.blur(button, { relatedTarget: document.body });
    expect(isFolded(details)).toBe(true);
  });

  it("reveals on mouse hover and collapses on leave, but not on touch", () => {
    const { container } = render(<RevealCard {...copy} />);
    const details = container.querySelector("[data-slot='reveal-card-details']") as HTMLElement;
    const card = container.querySelector("[data-slot='reveal-card']") as HTMLElement;

    fireEvent.pointerEnter(card, { pointerType: "touch" });
    expect(isFolded(details)).toBe(true);

    fireEvent.pointerEnter(card, { pointerType: "mouse" });
    expect(isFolded(details)).toBe(false);
    fireEvent.pointerLeave(card, { pointerType: "mouse" });
    expect(isFolded(details)).toBe(true);
  });

  it("pins a hovered preview open when the disclosure is clicked", () => {
    const { container } = render(<RevealCard {...copy} />);
    const card = container.querySelector("[data-slot='reveal-card']") as HTMLElement;
    const button = screen.getByRole("button");

    fireEvent.pointerEnter(card, { pointerType: "mouse" });
    expect(button.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(button);
    fireEvent.pointerLeave(card, { pointerType: "mouse" });
    expect(button.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });

  it("collapses on Escape and returns focus to the disclosure button", () => {
    const onExpandedChange = vi.fn();
    const { container } = render(
      <RevealCard {...copy} defaultExpanded onExpandedChange={onExpandedChange} />,
    );
    const card = container.querySelector("[data-slot='reveal-card']") as HTMLElement;
    fireEvent.keyDown(card, { key: "Escape" });
    expect(onExpandedChange).toHaveBeenCalledWith(false);
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Show details" }));
  });

  it("shows the media only in rich mode", () => {
    const media = <span>Ridge preview</span>;
    const { container, rerender } = render(<RevealCard {...copy} media={media} mode="standard" />);
    expect(container.querySelector("[data-slot='reveal-card-media']")).toBeNull();

    rerender(<RevealCard {...copy} media={media} mode="rich" />);
    expect(container.querySelector("[data-slot='reveal-card-media']")).not.toBeNull();
  });

  it("circles the accent border except on the quiet surface", () => {
    const { container, rerender } = render(<RevealCard {...copy} />);
    const card = () => container.querySelector("[data-slot='reveal-card']");
    expect(card()?.getAttribute("data-shimmer")).toBe("true");

    rerender(<RevealCard {...copy} mode="quiet" />);
    expect(card()?.getAttribute("data-shimmer")).toBeNull();
  });

  it("lets the active hint name the toggle, including custom labels", () => {
    render(<RevealCard {...copy} hints={{ close: "Close Atlas", hover: "Explore Atlas" }} />);
    const toggle = screen.getByRole("button", { name: /Explore Atlas/ });
    expect(toggle.hasAttribute("aria-label")).toBe(false);
    expect(toggle.textContent).toContain("Tap for details");
    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: /Close Atlas/ })).toBe(toggle);
    expect(toggle.textContent).toContain("Hide details");
  });

  it("adds a credit line under the details", () => {
    render(
      <RevealCard
        credit="Photo by Fictional Studio"
        defaultExpanded
        details="Details"
        heading="Atlas"
      />,
    );
    expect(screen.getByText("Photo by Fictional Studio").getAttribute("data-slot")).toBe(
      "reveal-card-credit",
    );
  });
});
