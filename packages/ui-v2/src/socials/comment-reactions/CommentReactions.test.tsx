// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { type CommentReaction, CommentReactions } from "./CommentReactions";

const reactions: CommentReaction[] = [
  { id: "1", initials: "AR", kind: "like", name: "Alex Rivera" },
  { id: "2", initials: "SL", kind: "like", name: "Sam Lee" },
];

describe("CommentReactions", () => {
  afterEach(cleanup);

  it("counts filters from the reaction data", () => {
    render(<CommentReactions reactions={reactions} />);
    expect(screen.getByRole("button", { name: "All 2" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Likes 2" })).toBeTruthy();
    expect(screen.getByText("Alex Rivera")).toBeTruthy();
  });

  it("switches the filter and reports the change", () => {
    const onFilterChange = vi.fn();
    render(
      <CommentReactions
        defaultFilter="all"
        onFilterChange={onFilterChange}
        reactions={[...reactions, { id: "3", kind: "like", name: "Jordan Kim" }]}
      />,
    );
    const likes = screen.getByRole("button", { name: "Likes 3" });
    fireEvent.click(likes);
    expect(onFilterChange).toHaveBeenCalledWith("likes");
    expect(likes.getAttribute("aria-pressed")).toBe("true");
  });

  it("shows an empty message when there are no reactions", () => {
    render(<CommentReactions />);
    expect(screen.getByText("No reactions yet")).toBeTruthy();
  });

  it("announces the loading state and hides the placeholder rows", () => {
    const { container } = render(<CommentReactions state="loading" />);
    expect(screen.getByRole("status").textContent).toContain("Loading reactions");
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it("shows an error alert with a retry action", () => {
    const onRetry = vi.fn();
    render(<CommentReactions onRetry={onRetry} state="error" />);
    expect(screen.getByRole("alert").textContent).toContain("Could not load reactions.");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("closes on Escape when a close handler is given", () => {
    const onClose = vi.fn();
    render(<CommentReactions onClose={onClose} />);
    fireEvent.keyDown(screen.getByRole("region", { name: "Reactions" }), { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
