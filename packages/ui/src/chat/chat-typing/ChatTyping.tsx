import "../chat-motion.css";

import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@shared/theme/cn";

const typingVariants = cva("inline-flex items-center rounded-lg", {
  defaultVariants: { size: "md" },
  variants: {
    size: {
      lg: "gap-1.5",
      md: "gap-1",
      sm: "gap-0.5",
    },
  },
});

const dotVariants = cva("rounded-full bg-muted-foreground", {
  defaultVariants: { size: "md" },
  variants: {
    size: {
      lg: "size-2",
      md: "size-1.5",
      sm: "size-1",
    },
  },
});

/* Keep the opacity ramp constant as each dot rises. */
const dotTone = ["opacity-100", "opacity-70", "opacity-50"] as const;

export type ChatTypingProps = Omit<ComponentProps<"span">, "children"> &
  VariantProps<typeof typingVariants> & {
    /** Draws the dots on a muted bubble. Leave it off when the dots sit beside a label. */
    bubble?: boolean;
    /** Provide names to announce a status. An empty list hides it. */
    users?: readonly string[];
    label?: ReactNode;
    isVisible?: boolean;
  };

/**
 * Three staggered dots that show someone is composing a reply. Pass users to announce who is typing.
 */
export function ChatTyping({
  users,
  label,
  isVisible = true,
  bubble = users !== undefined,
  className,
  size = "md",
  ...props
}: ChatTypingProps) {
  if (!isVisible || users?.length === 0) return null;
  if (users) {
    return (
      <span
        className={cn(
          "inline-flex min-h-9 max-w-full items-center gap-2 rounded-lg text-sm leading-5 text-muted-foreground",
          bubble && "bg-muted px-4 py-2 shadow-sm",
          className,
        )}
        data-slot="chat-typing-indicator"
        data-users={users.length === 1 ? "single" : "multiple"}
        role="status"
        {...props}
      >
        <ChatTyping size={size} />
        <span className="min-w-0 truncate">
          {label ??
            (users.length === 1
              ? `${users[0]} is typing...`
              : `${users.length} people are typing...`)}
        </span>
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn(typingVariants({ size }), bubble && "bg-muted px-4 py-3 shadow-sm", className)}
      data-bubble={bubble || undefined}
      data-size={size}
      data-slot="chat-typing"
      {...props}
    >
      {dotTone.map((tone, index) => (
        <span
          className={cn(dotVariants({ size }), tone)}
          key={tone}
          style={{ animationDelay: `${index * 150}ms` }}
        />
      ))}
    </span>
  );
}
