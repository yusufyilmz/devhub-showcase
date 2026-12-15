import "../chat-motion.css";

import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@shared/theme/cn";

export const chatBubbleVariants = cva("w-fit max-w-full wrap-anywhere", {
  defaultVariants: { size: "md", variant: "received" },
  variants: {
    size: {
      lg: "px-4 py-3.5 text-lg leading-7",
      md: "px-4 py-3 text-base leading-6",
      sm: "px-3 py-2.5 text-sm leading-[21px]",
    },
    variant: {
      received:
        "rounded-2xl border border-primary/20 bg-primary/10 text-foreground shadow-sm motion-lift",
      sent: "ml-auto rounded-2xl border border-primary/35 bg-primary/20 text-foreground shadow-sm motion-lift",
      system:
        "mx-auto rounded-xl bg-primary/5 shadow-sm backdrop-blur-sm text-center text-muted-foreground",
    },
  },
});

export type ChatBubbleProps = Omit<ComponentProps<"div">, "children"> &
  VariantProps<typeof chatBubbleVariants> & {
    /** Set only on a newly inserted message. Keep its key stable while streaming. */
    arriving?: boolean;
    children: ReactNode;
  };

/**
 * One message in a conversation. `received` comes from the other person, `sent` from the
 * current user and `system` marks a status line such as a saved change.
 */
export function ChatBubble({
  arriving,
  children,
  className,
  size,
  variant,
  ...props
}: ChatBubbleProps) {
  return (
    <div
      className={cn(chatBubbleVariants({ size, variant }), className)}
      data-arriving={arriving || undefined}
      data-size={size ?? "md"}
      data-slot="chat-bubble"
      data-variant={variant ?? "received"}
      {...props}
    >
      {children}
    </div>
  );
}
