// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { chatStorage } from "@internal/runtime/storage";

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

  it("offers a deliberate retry for a failed question without duplicating it or leaking a private note", async () => {
    const pending = Promise.withResolvers<string>();
    const answer = vi
      .fn()
      .mockRejectedValueOnce(new Error("provider details"))
      .mockReturnValueOnce(pending.promise);
    render(
      <PortfolioVisitorChat
        answerPremiumChat={answer}
        identity={identity}
        isMainPortfolio={false}
        sources={null}
        username="alex"
      />,
    );
    send("What is on display?");
    const alert = await screen.findByRole("alert");
    expect(alert.textContent).not.toContain("provider details");
    expect(screen.queryByText("Private Studio")).toBeNull();
    expect(screen.queryByText(/review every change/)).toBeNull();
    expect(screen.getByText("Answers come only from the published portfolio.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(screen.getByRole("status").textContent).toContain("Assistant is typing");
    expect(screen.queryByRole("alert")).toBeNull();
    expect(answer).toHaveBeenCalledTimes(2);
    expect(answer.mock.calls[1]?.slice(0, 3)).toEqual(answer.mock.calls[0]?.slice(0, 3));
    expect(answer.mock.calls[1]?.[3]).not.toBe(answer.mock.calls[0]?.[3]);
    await act(async () => pending.resolve("Two illustrations"));
    expect(screen.queryByRole("status")).toBeNull();
    expect(
      chatStorage.readVisitor(chatStorage.visitorKey(identity)).map((item) => item.text),
    ).toEqual(["What is on display?", "Two illustrations"]);
  });

  it("clears the retry target when another question is typed or a new conversation starts", async () => {
    const answer = vi.fn().mockRejectedValue(new Error("Unavailable"));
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
    await screen.findByRole("button", { name: "Try again" });
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Another question" } });
    expect(screen.queryByRole("button", { name: "Try again" })).toBeNull();
    send("Second");
    await screen.findByRole("button", { name: "Try again" });
    fireEvent.click(screen.getByRole("button", { name: "New chat" }));
    expect(screen.queryByRole("button", { name: "Try again" })).toBeNull();
    expect(screen.queryByRole("log")).toBeNull();
    expect(answer).toHaveBeenCalledTimes(2);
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
