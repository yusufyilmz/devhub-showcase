// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CommentItem } from "./CommentItem";

describe("CommentItem", () => {
  afterEach(cleanup);

  it("shows the author, time and body", () => {
    render(<CommentItem author="Alex Rivera" body="Clearer layout." time="3h ago" />);
    expect(screen.getByText("Alex Rivera")).toBeTruthy();
    expect(screen.getByText("3h ago")).toBeTruthy();
    expect(screen.getByText("Clearer layout.")).toBeTruthy();
  });

  it("hides every action when the host gives no handlers or counts", () => {
    render(<CommentItem author="Alex Rivera" body="Clearer layout." time="3h ago" />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("calls the like and reply handlers and reports the pressed state", () => {
    const onLike = vi.fn();
    const onReply = vi.fn();
    render(
      <CommentItem author="Alex" body="Hi" liked onLike={onLike} onReply={onReply} time="now" />,
    );
    const like = screen.getByRole("button", { name: "Like" });
    expect(like.getAttribute("aria-pressed")).toBe("true");
    for (const button of [like, screen.getByRole("button", { name: "Reply" })]) {
      expect(button.querySelector("svg")).toBeTruthy();
      expect(button.textContent).toBe("");
    }
    fireEvent.click(like);
    fireEvent.click(screen.getByRole("button", { name: "Reply" }));
    expect(onLike).toHaveBeenCalledTimes(1);
    expect(onReply).toHaveBeenCalledTimes(1);
  });

  it("shows the like count as a button only when a reactions handler exists", () => {
    const { rerender } = render(
      <CommentItem author="Alex" body="Hi" likeCount={3} onShowReactions={() => {}} time="now" />,
    );
    expect(screen.getByRole("button", { name: "3 likes" })).toBeTruthy();
    rerender(<CommentItem author="Alex" body="Hi" likeCount={3} time="now" />);
    expect(screen.queryByRole("button", { name: "3 likes" })).toBeNull();
    expect(screen.getByText("3 likes")).toBeTruthy();
  });

  it("marks only new rows for the single entrance animation", () => {
    const { container } = render(<CommentItem author="Alex" body="Hi" isNew time="now" />);
    expect(container.querySelector('[data-slot="comment-item"]')?.getAttribute("data-new")).toBe(
      "true",
    );
  });
});
