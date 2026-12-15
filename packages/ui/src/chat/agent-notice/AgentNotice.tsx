import "../chat-motion.css";

import type { ComponentProps, ReactNode } from "react";

import { X } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Typography } from "../../typography/typography";

export type AgentNoticeProps = Omit<ComponentProps<"div">, "title"> & {
  /** Animate only a newly inserted item. Omit for restored history. */
  arriving?: boolean;
  /** `tip` is a quiet suggestion; `notification` is a message that needs attention. */
  type?: "tip" | "notification";
  title: ReactNode;
  message?: ReactNode;
  /** Label of the action button, such as "Open workspace". */
  actionLabel?: ReactNode;
  onAction?: () => void;
  /** Set false to hide the action while keeping the text. */
  showAction?: boolean;
  /** Adds a dismiss button. Pass onDismiss to handle it. */
  onDismiss?: () => void;
  /** Accessible name of the dismiss button. */
  dismissLabel?: string;
};

const kickers = { notification: "Notification", tip: "Feature tip" } as const;

/**
 * A short message from the assistant that points at one next step. It has an optional action
 * and a dismiss button, and it never blocks the conversation.
 */
export function AgentNotice({
  type = "tip",
  title,
  message,
  actionLabel,
  onAction,
  showAction = true,
  onDismiss,
  dismissLabel = "Dismiss notice",
  arriving,
  className,
  ...props
}: AgentNoticeProps) {
  return (
    <div
      className={cn(
        "flex w-full items-start gap-1 rounded-2xl bg-card py-3 pe-1 ps-3.5 shadow-md inset-ring inset-ring-border",
        className,
      )}
      data-arriving={arriving || undefined}
      data-slot="agent-notice"
      data-type={type}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span
          className={cn(
            "text-xs font-medium text-muted-foreground",
            type === "notification" && "sr-only",
          )}
        >
          {kickers[type]}
        </span>
        <span className="text-[13px] leading-[21px] font-semibold text-foreground">{title}</span>
        {message && (
          <Typography
            as="p"
            className="text-xs leading-[18px] text-muted-foreground"
            variant="inherit"
          >
            {message}
          </Typography>
        )}
        {showAction && actionLabel && (
          <div className="flex">
            <Button
              className="h-auto min-h-0 max-w-full border-0 p-0 text-[13px] leading-[21px] whitespace-normal underline underline-offset-4"
              onClick={onAction}
              size="sm"
              type="button"
              variant="link"
            >
              {actionLabel}
            </Button>
          </div>
        )}
      </div>
      {onDismiss && (
        <Button
          aria-label={dismissLabel}
          className="size-7"
          onClick={onDismiss}
          presentation="icon"
          size="sm"
          variant="ghost"
        >
          <X aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}
