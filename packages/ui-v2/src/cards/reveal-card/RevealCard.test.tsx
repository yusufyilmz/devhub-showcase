// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { RevealCard } from "./RevealCard";

afterEach(cleanup);

const copy = {
  brief: "A short introduction",
  details: "The full story.",
  heading: "Case study",
};

describe("RevealCard", () => {
  it("keeps details hidden until the disclosure button is clicked", () => {
    const { container } = render(<RevealCard {...copy} />);
    const details = container.querySelector("[data-slot='reveal-card-details']") as HTMLElement;
    const button = screen.getByRole("button", { name: "Show details" });
    expect(details.hidden).toBe(true);
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(button.getAttribute("aria-controls")).toBe(details.id);

    fireEvent.click(button);
    expect(details.hidden).toBe(false);
    expect(screen.getByRole("button", { name: "Hide details" }).getAttribute("aria-expanded")).toBe(
      "true",
    );
  });

  it("reveals on keyboard focus and collapses when focus leaves the card", () => {
    const { container } = render(<RevealCard {...copy} />);
    const details = container.querySelector("[data-slot='reveal-card-details']") as HTMLElement;
    const button = screen.getByRole("button", { name: "Show details" });
    fireEvent.focus(button);
    expect(details.hidden).toBe(false);

    fireEvent.blur(button, { relatedTarget: document.body });
    expect(details.hidden).toBe(true);
  });

  it("reveals on mouse hover and collapses on leave, but not on touch", () => {
    const { container } = render(<RevealCard {...copy} />);
    const details = container.querySelector("[data-slot='reveal-card-details']") as HTMLElement;
    const card = container.querySelector("[data-slot='reveal-card']") as HTMLElement;

    fireEvent.pointerEnter(card, { pointerType: "touch" });
    expect(details.hidden).toBe(true);

    fireEvent.pointerEnter(card, { pointerType: "mouse" });
    expect(details.hidden).toBe(false);
    fireEvent.pointerLeave(card, { pointerType: "mouse" });
    expect(details.hidden).toBe(true);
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
});
