import type { ReactNode } from "react";

import { ChatBubble } from "@shared/ui/chat-bubble";

export type ConversationMessage = {
  id: string | number;
  role: "user" | "assistant" | "system";
  text: string;
};

export function Conversation({
  messages,
  busy,
  working,
  review,
  label,
}: {
  messages: readonly ConversationMessage[];
  busy: boolean;
  working: string;
  review?: ReactNode;
  label: string;
}) {
  return (
    <div
      aria-busy={busy}
      aria-label="Conversation"
      aria-live="polite"
      className="grid min-w-0 gap-3"
      role="log"
    >
      {messages.map((item) => (
        <ChatBubble
          className="max-w-[90%] whitespace-pre-wrap"
          data-role={item.role}
          key={item.id}
          variant={item.role === "user" ? "sent" : item.role === "system" ? "system" : "received"}
        >
          <span className="sr-only">
            {item.role === "user" ? "You" : item.role === "system" ? "System" : label}:{" "}
          </span>
          {item.text}
        </ChatBubble>
      ))}
      {busy && (
        <p className="text-sm text-muted-foreground" role="status">
          {working}
        </p>
      )}
      {review}
    </div>
  );
}
