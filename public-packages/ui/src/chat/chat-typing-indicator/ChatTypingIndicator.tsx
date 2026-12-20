import type { ReactNode } from "react";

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
export function ChatTypingIndicator(props: ChatTypingIndicatorProps) {
  return <ChatTyping {...props} />;
}
