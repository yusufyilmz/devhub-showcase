// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Messages } from "./Messages";

const items = [
  {
    id: "1",
    initials: "AR",
    read: false,
    time: "Just now",
    title: "Alex Rivera · Great work on the new page!",
  },
  { id: "2", initials: "SL", read: true, time: "Yesterday", title: "Sam Lee · Can we review?" },
];

describe("Messages", () => {
  afterEach(cleanup);

  it("labels the trigger with the unread message count", () => {
    render(<Messages items={items} />);
    expect(screen.getByRole("button", { name: "Messages, 1 unread" })).toBeTruthy();
  });

  it("opens the messages panel and reports the change", () => {
    const onOpenChange = vi.fn();
    render(<Messages items={items} onOpenChange={onOpenChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Messages, 1 unread" }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("region", { name: "Messages" })).toBeTruthy();
  });

  it("shows message-specific empty copy", () => {
    render(<Messages defaultOpen />);
    expect(screen.getByText("No messages yet")).toBeTruthy();
    expect(screen.getByText("New conversations will appear here.")).toBeTruthy();
  });

  it("announces loading and offers retry after an error", () => {
    const onRetry = vi.fn();
    const { rerender } = render(<Messages defaultOpen state="loading" />);
    expect(screen.getByText("Loading messages").closest("[role='status']")).not.toBeNull();
    rerender(<Messages defaultOpen onRetry={onRetry} state="error" />);
    expect(screen.getByRole("alert").textContent).toContain("We could not load your messages.");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
