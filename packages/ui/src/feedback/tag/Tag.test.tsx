// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Tag } from "./Tag";

describe("Tag", () => {
  afterEach(cleanup);

  it("enables the shine only when requested", () => {
    const { rerender } = render(<Tag label="Design" />);
    expect(screen.getByText("Design").closest("[data-shiny]")).toBeNull();

    rerender(<Tag label="Design" shiny />);
    expect(screen.getByText("Design").closest("[data-shiny]")).toBeTruthy();
  });

  it("exposes separate selection and removal actions", () => {
    const select = vi.fn();
    const remove = vi.fn();
    render(<Tag label="Design" onClick={select} onRemove={remove} selected={false} />);

    const toggle = screen.getByRole("button", { name: "Design" });
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(toggle);
    expect(select).toHaveBeenCalledTimes(1);
    expect(remove).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Remove Design" }));
    expect(remove).toHaveBeenCalledTimes(1);
    expect(select).toHaveBeenCalledTimes(1);
  });
});
