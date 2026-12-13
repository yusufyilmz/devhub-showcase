// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BoardCardComments } from "./BoardCardComments";

describe("BoardCardComments", () => {
  afterEach(cleanup);

  it("delegates the collapsed thread and retry to shared Comments", () => {
    const retry = vi.fn();
    const comments = [
      { author: "Alex", body: "First", id: "a", time: "1h" },
      { author: "Sam", body: "Second", id: "b", time: "2h" },
    ];
    const view = render(<BoardCardComments comments={comments} />);
    expect(screen.getByText("First")).toBeTruthy();
    expect(screen.queryByText("Second")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /View more comments/i }));
    expect(screen.getByText("Second")).toBeTruthy();
    view.rerender(<BoardCardComments onRetry={retry} state="error" />);
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(retry).toHaveBeenCalledOnce();
  });

  it("shows the count and latest comment in the ready state and calls reply", () => {
    const onReply = vi.fn();
    render(
      <BoardCardComments count={2} latestComment="Table for six confirmed." onReply={onReply} />,
    );
    expect(screen.getByText("2 comments")).toBeTruthy();
    expect(screen.getByText("“Table for six confirmed.”")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Reply" }));
    expect(onReply).toHaveBeenCalledTimes(1);
  });

  it("hides the add control in the empty state when no handler is given", () => {
    render(<BoardCardComments state="empty" />);
    expect(screen.getByText(/No comments yet/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Add comment" })).toBeNull();
  });
});
