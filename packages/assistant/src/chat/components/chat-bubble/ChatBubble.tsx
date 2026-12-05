"use client";

import React from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

import { Card } from "@shared/ui/cards";
import { convertSystemProps, extractSystemProps, type SystemProps } from "@shared/ui/utils";

const chatBubbleVariants = cva(
  "break-words shadow-[0_0.25rem_0.75rem_rgb(0_0_0/0.12)] transition-all",
  {
    defaultVariants: {
      size: "md",
      variant: "received",
    },
    variants: {
      size: {
        lg: "text-lg",
        md: "text-base",
        sm: "text-sm",
      },
      variant: {
        received: "bg-card border-border",
        sent: "ml-auto bg-gradient-to-br from-primary to-primary/90 text-primary-foreground shadow-md",
        system: "bg-accent/30 text-accent-foreground text-center italic backdrop-blur-sm",
      },
    },
  },
);

export interface ChatBubbleProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof chatBubbleVariants>,
    SystemProps {
  /** Enable glow effect on hover */
  enableGlow?: boolean;
  /** Enable hover effects */
  enableHover?: boolean;
  /** Show glass morphism effect */
  glassEffect?: boolean;
  /** Maximum width of the bubble */
  maxWidth?: string;
}

export const ChatBubble = React.forwardRef<HTMLDivElement, ChatBubbleProps>(
  (
    {
      className,
      variant,
      size,
      enableHover = true,
      enableGlow = false,
      maxWidth = "75%",
      glassEffect = false,
      ...props
    },
    ref,
  ) => {
    const [systemProps, otherProps] = extractSystemProps(props);
    const systemStyles = convertSystemProps(systemProps);

    return (
      <Card
        appearance={variant === "system" ? "subtle" : "default"}
        className={cn(
          chatBubbleVariants({ size, variant }),
          "rounded-2xl border-0! px-4 py-3",
          className,
        )}
        data-slot="chat-bubble-enhanced"
        hoverScale={1.01}
        hoverTranslateY={-1}
        ref={ref}
        style={{
          ...systemStyles,
          maxWidth,
        }}
        transitionDuration={200}
        withGlow={enableGlow}
        withHover={enableHover && variant !== "system"}
        {...otherProps}
      />
    );
  },
);
ChatBubble.displayName = "ChatBubble";
