"use client";

import type { ReactNode } from "react";

import type { ChatIdentity } from "@internal/runtime/chat";
import { chatStorage } from "@internal/runtime/storage";

import { streamPortfolioAnswer } from "../portfolio-stream";
import { ChatScreen } from "./ChatScreen";
import { useVisitorChat } from "./use-visitor-chat";

export function PortfolioVisitorChat({
  identity,
  answerPremiumChat,
  isMainPortfolio,
  sources,
  username,
}: {
  answerPremiumChat: (
    username: string,
    message: string,
    sessionId: string,
    requestId: string,
  ) => Promise<string>;
  identity: ChatIdentity;
  isMainPortfolio: boolean;
  sources: ReactNode;
  username: string;
}) {
  const key = chatStorage.visitorKey(identity);
  return (
    <VisitorSession
      key={key}
      name={identity.name}
      send={(text, session, signal, onDelta) =>
        isMainPortfolio
          ? streamPortfolioAnswer(username, session, text, onDelta, signal)
          : answerPremiumChat(username, text, session, crypto.randomUUID())
      }
      sources={sources}
      storageKey={key}
      username={username}
    />
  );
}

function VisitorSession({
  storageKey,
  name,
  username,
  sources,
  send,
}: {
  storageKey: string;
  name: string;
  username: string;
  sources: ReactNode;
  send: Parameters<typeof useVisitorChat>[1];
}) {
  const chat = useVisitorChat(
    storageKey,
    send,
    "The assistant is unavailable right now. Reload the portfolio or try again later.",
  );
  return (
    <ChatScreen
      busy={chat.pending}
      disabled={!chat.ready}
      error={chat.error}
      message={chat.question}
      messages={chat.messages}
      notice={
        <>
          <p>
            AI can make mistakes. Questions are sent to OpenAI. Avoid sharing sensitive information.
          </p>
          {sources}
        </>
      }
      onMessageChange={chat.setQuestion}
      onReset={chat.reset}
      onRetry={chat.retry}
      onStop={chat.stop}
      onSubmit={chat.submit}
      visitor={{ href: `/${encodeURIComponent(username)}`, name }}
    />
  );
}
