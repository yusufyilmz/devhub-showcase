import type { ReactNode } from "react";

export type AnimatedTooltipPlacement = "top" | "bottom" | "left" | "right";

export interface AnimatedTooltipProps {
  arrow?: boolean;
  children: ReactNode;
  className?: string;
  content: ReactNode;
  contentClassName?: string;
  delay?: number;
  disabled?: boolean;
  followCursor?: boolean;
  offset?: number;
  placement?: AnimatedTooltipPlacement;
}
