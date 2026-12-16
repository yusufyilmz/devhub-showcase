// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { chatStorage } from "@shared/runtime/storage";

import { PortfolioVisitorChat } from "./PortfolioVisitorChat";

const identity = { id: "alex", name: "Alex", revision: 1 };
function send(text: string) {
  fireEvent.change(screen.getByRole("textbox"), { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));
}

describe("Portfolio visitor chat", () => {
  afterEach(() => {
    cleanup();
    sessionStorage.clear();
  });

  it("ignores a stopped reply, then resets the current history", async () => {
    const pending = Promise.withResolvers<string>();
    const answer = vi
      .fn()
      .mockReturnValueOnce(pending.promise)
      .mockResolvedValueOnce("Second answer");
    render(
      <PortfolioVisitorChat
        answerPremiumChat={answer}
        identity={identity}
        isMainPortfolio={false}
        sources={null}
        username="alex"
      />,
    );
    send("First");
    fireEvent.click(screen.getByRole("button", { name: "Stop generating" }));
    send("Second");
    await screen.findByText("Second answer");
    await act(async () => pending.resolve("Stopped answer"));
    expect(screen.queryByText("Stopped answer")).toBeNull();
    expect(answer).toHaveBeenCalledTimes(2);
    fireEvent.click(screen.getByRole("button", { name: "New chat" }));
    expect(chatStorage.readVisitor(chatStorage.visitorKey(identity))).toEqual([]);
  });

  it("keeps the previous revision out of the next conversation, including pending replies", async () => {
    const pending = Promise.withResolvers<string>();
    const props = {
      answerPremiumChat: () => pending.promise,
      isMainPortfolio: false,
      sources: null,
      username: "alex",
    };
    const view = render(<PortfolioVisitorChat {...props} identity={identity} />);
    send("Question about the first revision");
    const next = { ...identity, revision: 2 };
    view.rerender(<PortfolioVisitorChat {...props} identity={next} />);
    await act(async () => pending.resolve("Answer for the first revision"));
    expect(screen.queryByRole("log")).toBeNull();
    expect(chatStorage.readVisitor(chatStorage.visitorKey(next))).toEqual([]);
    expect(chatStorage.readVisitor(chatStorage.visitorKey(identity))).toHaveLength(1);
  });
});
