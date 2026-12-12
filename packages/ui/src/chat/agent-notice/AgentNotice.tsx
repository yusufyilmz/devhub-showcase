import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";
import { X } from "lucide-react";

import { Button } from "../../actions/button";

export type AgentNoticeProps = Omit<ComponentProps<"div">, "title"> & {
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
  className,
  ...props
}: AgentNoticeProps) {
  return (
    <div
      className={cn(
        "flex w-full items-start gap-1 rounded-2xl border border-border bg-card py-3 pr-1 pl-3.5 shadow-md",
        className,
      )}
      data-slot="agent-notice"
      data-type={type}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-xs font-medium text-muted-foreground">{kickers[type]}</span>
        <span className="text-sm font-semibold text-foreground">{title}</span>
        {message && <p className="text-xs leading-[18px] text-muted-foreground">{message}</p>}
        {showAction && actionLabel && (
          <div className="pt-1">
            <Button
              className="h-auto min-h-7 px-0 underline underline-offset-4"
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
