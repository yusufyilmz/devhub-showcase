// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Comments, type CommentThreadEntry } from "./Comments";

const thread: CommentThreadEntry[] = [
  {
    author: "Alex Rivera",
    body: "Really like this new design.",
    id: "c1",
    replies: [{ author: "Sam Lee", body: "Agreed.", id: "c2", time: "1h ago" }],
    time: "3h ago",
  },
  { author: "Jordan Kim", body: "The mobile layout looks great too.", id: "c3", time: "5h ago" },
];

describe("Comments", () => {
  afterEach(cleanup);

  it("shows the empty message when there are no comments", () => {
    render(<Comments comments={[]} />);
    expect(screen.getByText("No comments yet. Be the first to share your thoughts.")).toBeTruthy();
  });

  it("collapses to the first comment and offers to view more", () => {
    render(<Comments comments={thread} />);
    expect(screen.getByText("Really like this new design.")).toBeTruthy();
    expect(screen.queryByText("The mobile layout looks great too.")).toBeNull();
    const toggle = screen.getByRole("button", { name: "View more comments" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });

  it("expands through the toggle and reports the change", () => {
    const onExpandedChange = vi.fn();
    render(<Comments comments={thread} onExpandedChange={onExpandedChange} />);
    fireEvent.click(screen.getByRole("button", { name: "View more comments" }));
    expect(onExpandedChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("The mobile layout looks great too.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Show fewer comments" })).toBeTruthy();
  });

  it("shows a loading status and an error alert with retry", () => {
    const onRetry = vi.fn();
    const { rerender } = render(<Comments state="loading" />);
    expect(screen.getByText("Loading comments").closest("[role='status']")).not.toBeNull();
    rerender(<Comments onRetry={onRetry} state="error" />);
    expect(screen.getByRole("alert").textContent).toContain("Could not load comments.");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("passes a new comment from the composer to onSubmit", () => {
    const onSubmit = vi.fn();
    render(<Comments comments={[]} onSubmit={onSubmit} />);
    const input = screen.getByRole("textbox", { name: "Write a comment" });
    fireEvent.change(input, { target: { value: "Great update" } });
    fireEvent.submit(input.closest("form") as HTMLFormElement);
    expect(onSubmit).toHaveBeenCalledWith("Great update");
  });

  it("announces the host message politely", () => {
    render(<Comments announcement="Comment posted." comments={thread} />);
    const statuses = screen.getAllByRole("status");
    expect(statuses.some((status) => status.textContent === "Comment posted.")).toBe(true);
  });
});
