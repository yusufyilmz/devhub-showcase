import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

export const chatBubbleVariants = cva("break-words", {
  defaultVariants: { size: "md", variant: "received" },
  variants: {
    size: {
      lg: "px-4 py-3.5 text-lg leading-7",
      md: "px-4 py-3 text-base leading-6",
      sm: "px-3 py-2.5 text-sm leading-[21px]",
    },
    variant: {
      received: "rounded-2xl border border-border bg-card text-card-foreground shadow-xs",
      sent: "ml-auto rounded-2xl bg-primary text-primary-foreground shadow-xs",
      system: "rounded-xl bg-muted text-center text-muted-foreground",
    },
  },
});

export type ChatBubbleProps = Omit<ComponentProps<"div">, "children"> &
  VariantProps<typeof chatBubbleVariants> & {
    /** The message text. Keep it as plain text or inline markup, not block layout. */
    children: ReactNode;
  };

/**
 * One message in a conversation. `received` comes from the other person, `sent` from the
 * current user and `system` marks a status line such as a saved change.
 */
export function ChatBubble({ children, className, size, variant, ...props }: ChatBubbleProps) {
  return (
    <div
      className={cn(chatBubbleVariants({ size, variant }), className)}
      data-size={size ?? "md"}
      data-slot="chat-bubble"
      data-variant={variant ?? "received"}
      {...props}
    >
      {children}
    </div>
  );
}
