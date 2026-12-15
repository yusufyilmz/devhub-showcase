import type { ComponentProps, ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { AssistantGlyph } from "../chat-assistant-glyph";

export type ChatContextBadgeProps = Omit<ComponentProps<"span">, "children"> & {
  /** Name of the assistant or context, such as "Studio". */
  label?: ReactNode;
  /** Swap the mark for another one. Pass `null` to show the label alone. */
  icon?: ReactNode;
};

/**
 * Labels which assistant or context the composer is talking to. It sits in the composer's
 * badge slot and is not interactive.
 */
export function ChatContextBadge({
  label = "Studio",
  icon,
  className,
  ...props
}: ChatContextBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-lg border border-border bg-card shadow-sm px-2.5 text-xs font-bold whitespace-nowrap text-foreground",
        className,
      )}
      data-slot="chat-context-badge"
      {...props}
    >
      {icon === undefined ? <AssistantGlyph /> : icon}
      <span>{label}</span>
    </span>
  );
}
