import "../chat-motion.css";

import type { ComponentProps } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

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
  };

/**
 * Three staggered dots that show someone is composing a reply. The dots are decorative; pair
 * them with `ChatTypingIndicator` when screen reader users need the status as text.
 */
export function ChatTyping({ bubble = false, className, size = "md", ...props }: ChatTypingProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(typingVariants({ size }), bubble && "bg-muted px-4 py-3", className)}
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
