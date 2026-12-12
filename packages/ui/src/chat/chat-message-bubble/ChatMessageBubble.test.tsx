// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ChatMessageBubble } from "./ChatMessageBubble";

describe("ChatMessageBubble", () => {
  afterEach(cleanup);

  it("moves the sender and text together only on arrival", () => {
    const { container } = render(
      <ChatMessageBubble arriving sender="Alex" time="10:24">
        Hello
      </ChatMessageBubble>,
    );
    expect(container.firstElementChild?.hasAttribute("data-arriving")).toBe(true);
    expect(screen.getByText("Hello").hasAttribute("data-arriving")).toBe(false);
  });

  it("shows the sender, status, time and message for received messages", () => {
    render(
      <ChatMessageBubble
        dateTime="2026-12-10T10:24:00Z"
        sender="Alex"
        status="online"
        time="10:24 AM"
      >
        Of course. We can work from your existing experience.
      </ChatMessageBubble>,
    );
    expect(screen.getByText("Alex")).toBeTruthy();
    expect(screen.getByText("online")).toBeTruthy();
    expect(screen.getByText("10:24 AM").tagName).toBe("TIME");
    expect(screen.getByText("AL")).toBeTruthy();
    expect(screen.getByText("Of course. We can work from your existing experience.")).toBeTruthy();
  });

  it("hides the status when showSenderStatus is off", () => {
    render(
      <ChatMessageBubble sender="Alex" showSenderStatus={false} status="online" time="10:24 AM">
        Hello
      </ChatMessageBubble>,
    );
    expect(screen.queryByText("online")).toBeNull();
  });

  it("shows the delivery line only for sent messages", () => {
    const { rerender } = render(
      <ChatMessageBubble delivery="read" sender="You" time="10:25 AM" variant="sent">
        Could you help me polish my summary?
      </ChatMessageBubble>,
    );
    expect(screen.getByText("read")).toBeTruthy();
    expect(screen.queryByText("AL")).toBeNull();
    rerender(
      <ChatMessageBubble delivery="read" sender="Alex" time="10:25 AM">
        Received
      </ChatMessageBubble>,
    );
    expect(screen.queryByText("read")).toBeNull();
  });
});
