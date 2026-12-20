"use client";
import type { ComponentProps } from "react";

import type { ChatMessage } from "@internal/types";

import { EngineerPortfolioView } from "./EngineerPortfolioView";

export function EngineerPortfolio({
  sendMessage,
  ...props
}: Omit<ComponentProps<typeof EngineerPortfolioView>, "handleSendMessage"> & {
  sendMessage: (username: string, message: ChatMessage, sessionId: string) => Promise<ChatMessage>;
}) {
  const username = props.chatIdentity?.username;
  return (
    <EngineerPortfolioView
      {...props}
      handleSendMessage={async (message, sessionId, onDelta) => {
        if (!username) return Promise.reject(new Error("Chat is unavailable"));
        if (message.type === "cv" && onDelta) {
          const { streamPortfolioAnswer } = await import("@internal/assistant/stream-client");
          const content = await streamPortfolioAnswer(
            username,
            sessionId,
            message.content,
            onDelta,
          );
          return {
            ...message,
            category: "unknown",
            content,
            role: "assistant" as ChatMessage["role"],
            timestamp: Date.now(),
          };
        }
        return sendMessage(username, message, sessionId);
      }}
    />
  );
}
