import { describe, expect, it, vi } from "vitest";

import type { ChatMessage } from "@internal/types";

import { exampleViewProfile, getPortfolioExample } from "@/features/platform/examples/data";

import { EngineerPortfolio } from "./EngineerPortfolio";

const stream = vi.hoisted(() => vi.fn());
vi.mock("@internal/assistant/stream-client", () => ({ streamPortfolioAnswer: stream }));

const example = getPortfolioExample("avery-morgan");
if (!example) throw new Error("Engineer portfolio example is missing");
const profile = exampleViewProfile(example);
const identity = { id: "fixture", name: profile.name, revision: 1, username: example.slug };
const message: ChatMessage = {
  category: "overview",
  content: "Question",
  role: "user",
  type: "cv",
};

describe("EngineerPortfolio", () => {
  it("keeps chat disabled in previews", () => {
    expect(EngineerPortfolio({ profile }).props.chat).toBeNull();
    expect(
      EngineerPortfolio({ chatIdentity: identity, extras: true, profile }).props.chat,
    ).toBeNull();
  });

  it("preserves the published portfolio action and streaming callbacks", async () => {
    const response: ChatMessage = { ...message, content: "Answer", role: "assistant" };
    const sendMessage = vi.fn().mockResolvedValue(response);
    stream.mockResolvedValue("Streamed answer");
    const { chat } = EngineerPortfolio({
      chatIdentity: identity,
      extras: true,
      profile,
      sendMessage,
    }).props;
    const send = chat.props.handleSendMessage;
    expect(await send(message, "session")).toEqual(response);
    expect(sendMessage).toHaveBeenCalledWith(identity.username, message, "session");

    const onDelta = vi.fn();
    expect(await send(message, "session", onDelta)).toMatchObject({
      category: "unknown",
      content: "Streamed answer",
      role: "assistant",
    });
    expect(stream).toHaveBeenCalledWith(identity.username, "session", message.content, onDelta);
    expect(sendMessage).toHaveBeenCalledTimes(1);
  });
});
