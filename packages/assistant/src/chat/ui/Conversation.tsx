import type { ReactNode } from "react";

import { getMessages, type Locale } from "@internal/config/i18n";
import { Button } from "@mydevstudio/ui/button";
import { ChatBubble } from "@mydevstudio/ui/chat-bubble";
import { ChatTyping } from "@mydevstudio/ui/chat-typing";

export type ConversationMessage = {
  id: string | number;
  role: "user" | "assistant" | "system";
  text: string;
};

export function ConversationError({
  error,
  locale,
  onRetry,
}: {
  error: string;
  locale: Locale;
  onRetry?: () => void;
}) {
  return (
    <p className="text-destructive" role="alert">
      {error}
      {onRetry && (
        <Button onClick={onRetry} type="button" variant="link">
          {getMessages(locale).chat.companion.retry}
        </Button>
      )}
    </p>
  );
}

export function Conversation({
  messages,
  busy,
  locale,
  review,
  label,
}: {
  messages: readonly ConversationMessage[];
  busy: boolean;
  locale: Locale;
  review?: ReactNode;
  label: string;
}) {
  const copy = getMessages(locale).chat.chatWindow;
  return (
    <>
      <div
        aria-busy={busy}
        aria-label={copy.conversation}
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
              {item.role === "user" ? copy.you : item.role === "system" ? copy.system : label}:{" "}
            </span>
            {item.text}
          </ChatBubble>
        ))}
      </div>
      {busy && <ChatTyping className="w-fit" label={copy.typing} users={[label]} />}
      {review}
    </>
  );
}
