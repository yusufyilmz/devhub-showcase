// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Avatar } from "./Avatar";

describe("Avatar", () => {
  afterEach(cleanup);

  it("shows initials as a fallback when no image is given", () => {
    const { container } = render(<Avatar initials="al" />);
    expect(screen.getByText("al")).toBeTruthy();
    expect(container.querySelector("[data-slot='avatar']")?.getAttribute("data-appearance")).toBe(
      "fallback",
    );
  });

  it("renders the image with its alt text when src is given", () => {
    render(<Avatar alt="Ada Lovelace" initials="AL" src="/ada.png" />);
    expect(screen.getByRole("img", { name: "Ada Lovelace" }).getAttribute("src")).toBe("/ada.png");
  });

  it("adds the presence dot only when asked", () => {
    const { container, rerender } = render(<Avatar initials="AL" />);
    expect(container.querySelector("[data-slot='avatar-badge']")).toBeNull();
    rerender(<Avatar initials="AL" showBadge />);
    expect(container.querySelector("[data-slot='avatar-badge']")).not.toBeNull();
  });
});
