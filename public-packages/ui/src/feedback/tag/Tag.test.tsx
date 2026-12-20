// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Tag } from "./Tag";

describe("Tag", () => {
  afterEach(cleanup);

  it.each(["info", "success"] as const)("uses the %s status border and tint", (variant) => {
    render(<Tag label="Draft" variant={variant} />);
    const tag = screen.getByText("Draft").closest("[data-slot='tag']");
    expect(tag?.classList).toContain(`border-status-${variant}`);
    expect(tag?.classList).toContain(`bg-status-${variant}/10`);
  });

  it.each(["tag", "chip"] as const)(
    "sizes and focuses both %s actions independently",
    (presentation) => {
      render(<Tag label="A" onClick={vi.fn()} onRemove={vi.fn()} presentation={presentation} />);
      const action = screen.getByRole("button", { name: "A" });
      const remove = screen.getByRole("button", { name: "Remove A" });
      expect(action.classList).toContain("min-w-6");
      expect(action.classList).toContain("min-h-6");
      expect(remove.classList).toContain("size-6");
      for (const button of [action, remove]) {
        expect(button.classList).toContain("focus-visible:outline-2");
        expect(button.className).not.toContain("outline-none");
      }
      expect(action.parentElement?.className).not.toContain("outline-none");
    },
  );

  it("combines chip selection with tag removal without triggering both actions", () => {
    const select = vi.fn();
    const remove = vi.fn();
    render(<Tag label="Design" onClick={select} onRemove={remove} presentation="chip" />);
    const action = screen.getByRole("button", { name: "Design" });
    expect(action.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Remove Design" }));
    expect(remove).toHaveBeenCalledOnce();
    expect(select).not.toHaveBeenCalled();
    fireEvent.click(action);
    expect(select).toHaveBeenCalledOnce();
  });

  it("draws the highlight sweep only when shiny", () => {
    const { container, rerender } = render(<Tag label="Featured" shiny />);
    const tag = () => container.querySelector("[data-slot='tag']");
    expect(tag()?.className).toContain("motion-shine");
    expect(tag()?.className).toContain("after:via-current/28");

    rerender(<Tag label="Featured" />);
    expect(tag()?.className).not.toContain("motion-shine");
  });

  it("renders plain text when it is not interactive", () => {
    render(<Tag label="Website" />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("Website")).toBeTruthy();
  });

  it("makes the label a pressable button when onClick is given", () => {
    const onClick = vi.fn();
    render(<Tag label="Design" onClick={onClick} selected />);
    const button = screen.getByRole("button", { name: "Design" });
    expect(button.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("names the remove button after the label by default", () => {
    const onRemove = vi.fn();
    render(<Tag label="Design" onRemove={onRemove} />);
    fireEvent.click(screen.getByRole("button", { name: "Remove Design" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("exposes the variant as a data attribute", () => {
    const { container } = render(<Tag label="Done" variant="success" />);
    expect(container.querySelector("[data-slot='tag']")?.getAttribute("data-variant")).toBe(
      "success",
    );
  });

  it("keeps the brand tint light enough for its label", () => {
    render(<Tag label="Website" variant="brand" />);
    const tag = screen.getByText("Website").closest("[data-slot='tag']");
    expect(tag?.className).toContain("bg-primary/10");
  });
});
