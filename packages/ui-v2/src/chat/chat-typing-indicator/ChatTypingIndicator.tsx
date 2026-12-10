import type { ReactNode } from "react";

import { cn } from "cn";

import { ChatTyping } from "../chat-typing";

export type ChatTypingIndicatorProps = {
  /** Display names of the people who are typing. An empty list renders nothing. */
  users: readonly string[];
  /** Replaces the generated sentence, such as a translated or shorter label. */
  label?: ReactNode;
  /** Set to false to hide the indicator without unmounting its parent. */
  isVisible?: boolean;
  className?: string;
};

/**
 * Says who is typing next to animated dots. It is a polite status region, so the text is
 * announced once when it appears without interrupting the current reading.
 */
export function ChatTypingIndicator({
  users,
  label,
  isVisible = true,
  className,
}: ChatTypingIndicatorProps) {
  if (!isVisible || users.length === 0) return null;

  const text =
    label ??
    (users.length === 1 ? `${users[0]} is typing...` : `${users.length} people are typing...`);

  return (
    <div
      className={cn(
        "inline-flex min-h-9 max-w-full items-center gap-2 rounded-lg bg-muted px-4 py-2 text-sm leading-5 text-muted-foreground",
        className,
      )}
      data-slot="chat-typing-indicator"
      data-users={users.length === 1 ? "single" : "multiple"}
      role="status"
    >
      <ChatTyping size="md" />
      <span className="min-w-0 truncate">{text}</span>
    </div>
  );
}
