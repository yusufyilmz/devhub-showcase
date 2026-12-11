import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

import { ChatStarter, type ChatStarterIcon } from "../chat-starter";

export type AISuggestionCardProps = Omit<ComponentProps<"button">, "children" | "title"> & {
  /** Short action, such as "Refine my summary". */
  title: ReactNode;
  /** One line that says what the suggestion does. */
  description: ReactNode;
  icon?: ChatStarterIcon;
  /** `stacked` suits a grid of cards; `row` suits a list on narrow screens. */
  layout?: "stacked" | "row";
  /** Marks the suggestion as the one that fills the composer. */
  selected?: boolean;
};

/**
 * A pressable AI suggestion. It is a ChatStarter with the Figma names: the description is the
 * one-line detail, and hover comes from the card itself.
 */
export function AISuggestionCard({ description, className, ...props }: AISuggestionCardProps) {
  return (
    <ChatStarter
      className={cn("enabled:hover:shadow-md", className)}
      detail={description}
      {...props}
    />
  );
}
