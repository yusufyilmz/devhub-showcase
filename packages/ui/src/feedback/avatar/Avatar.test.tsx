// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Avatar } from "./Avatar";

describe("Avatar", () => {
  afterEach(cleanup);

  it.each([
    ["profile", "size-24", "size-5"],
    ["profile-lg", "size-40", "size-7"],
  ] as const)("sizes the %s image and presence badge together", (size, frame, badge) => {
    const { container } = render(<Avatar initials="AL" showBadge size={size} src="/avatar.png" />);
    expect(container.querySelector("[data-slot='avatar']")?.classList.contains(frame)).toBe(true);
    const dot = container.querySelector("[data-slot='avatar-badge']");
    expect(dot?.classList.contains(badge)).toBe(true);
  });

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
