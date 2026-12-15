import "../chat-motion.css";

import type { ReactNode } from "react";

import { CheckCheck } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Avatar } from "../../feedback/avatar";
import { ChatBubble } from "../chat-bubble";

export type ChatMessageBubbleProps = {
  /** Animate only a newly inserted item. Omit for restored history. */
  arriving?: boolean;
  /** `received` shows the sender's avatar and status. `sent` shows the delivery line. */
  variant?: "received" | "sent";
  /** Display name of the sender. */
  sender: string;
  /** Initials for the avatar. Defaults to the first two letters of `sender`. */
  initials?: string;
  /** Profile image for the avatar. */
  avatarSrc?: string;
  /** Presence text such as "online". Shown for received messages when `showSenderStatus` is set. */
  status?: string;
  showSenderStatus?: boolean;
  /** Formatted time, such as "10:24 AM". Format it in the caller's locale. */
  time: ReactNode;
  /** Machine-readable time for the `time` element. */
  dateTime?: string;
  /** Delivery text for sent messages, such as "read". */
  delivery?: ReactNode;
  /** The message text. */
  children: ReactNode;
  className?: string;
};

/**
 * A message with its sender, time and bubble. Pass formatted text; the component does not
 * format dates or send anything itself.
 */
export function ChatMessageBubble({
  variant = "received",
  sender,
  initials,
  avatarSrc,
  status,
  showSenderStatus = true,
  time,
  dateTime,
  delivery,
  children,
  arriving,
  className,
}: ChatMessageBubbleProps) {
  const isSent = variant === "sent";
  const showStatus = !isSent && showSenderStatus && Boolean(status);

  return (
    <div
      className={cn("flex w-full flex-col gap-1.5", isSent && "items-end", className)}
      data-arriving={arriving || undefined}
      data-role={variant}
      data-slot="chat-message-bubble"
    >
      <div className="flex w-full items-center justify-between gap-2 px-1">
        <div className="flex min-w-0 items-center gap-1.5">
          {!isSent && (
            <Avatar
              initials={initials ?? sender.trim().slice(0, 2).toUpperCase()}
              size="sm"
              src={avatarSrc}
            />
          )}
          <span className="truncate text-xs font-semibold text-foreground">{sender}</span>
          {showStatus && <span className="text-xs text-muted-foreground">{status}</span>}
        </div>
        <time className="shrink-0 text-xs text-muted-foreground" dateTime={dateTime}>
          {time}
        </time>
      </div>
      <ChatBubble size="md" variant={variant}>
        {children}
      </ChatBubble>
      {isSent && delivery && (
        <div className="flex items-center justify-end gap-1 px-1 text-xs text-muted-foreground">
          <CheckCheck aria-hidden="true" className="shrink-0" size={14} />
          <span>{delivery}</span>
        </div>
      )}
    </div>
  );
}
