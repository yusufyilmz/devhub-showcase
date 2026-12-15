"use client";

import { useId } from "react";

import { cn } from "@shared/theme/cn";

import { effectCompositionNames } from "../../effects/surface/surface";
import type { EffectComposition } from "../../effects/surface/types";
import { Typography } from "../../typography/typography";
import { ChatStarter, type ChatStarterIcon } from "../chat-starter";

export type ChatStarterOption = {
  title: string;
  detail: string;
  icon: ChatStarterIcon;
  composition?: EffectComposition;
  /** The text placed in the composer when this starter is chosen. */
  prompt: string;
};

export type ChatStartersProps = {
  starters: readonly ChatStarterOption[];
  /** `studio` offers starters to act on; `portfolio` offers questions to ask. */
  context?: "studio" | "portfolio";
  /** Replaces the heading that comes from `context`. */
  label?: string;
  /** `stacked` is a grid of cards from the medium breakpoint; `row` is always a list. */
  layout?: "stacked" | "row";
  /** The prompt currently in the composer, so its starter shows as pressed. */
  value?: string;
  onPick?: (prompt: string) => void;
  disabled?: boolean;
  className?: string;
};

const defaultLabel = {
  portfolio: "Or try a question",
  studio: "Or try a starter",
} as const;

/** A labelled set of suggested first messages. Choosing one hands its prompt to `onPick`. */
export function ChatStarters({
  starters,
  context = "studio",
  label,
  layout = "stacked",
  value,
  onPick,
  disabled = false,
  className,
}: ChatStartersProps) {
  const headingId = useId();
  if (starters.length === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      className={cn("@container/chat-starters flex flex-col gap-3", className)}
      data-context={context}
      data-slot="chat-starters"
    >
      <div className="flex items-center gap-3">
        <Typography
          as="h2"
          className="font-mono text-[11px] leading-4 font-bold tracking-[0.12em] whitespace-nowrap text-muted-foreground uppercase"
          id={headingId}
          variant="inherit"
        >
          {label ?? defaultLabel[context]}
        </Typography>
        <span aria-hidden="true" className="h-px flex-1 bg-border" />
      </div>
      <div
        className={cn(
          layout === "row"
            ? "flex flex-col gap-2"
            : "grid grid-cols-1 gap-2 @min-[600px]/chat-starters:grid-cols-3 @min-[600px]/chat-starters:gap-3",
        )}
      >
        {starters.map((starter, index) => (
          <ChatStarter
            composition={
              starter.composition ?? effectCompositionNames[index % effectCompositionNames.length]
            }
            detail={starter.detail}
            disabled={disabled}
            icon={starter.icon}
            key={starter.prompt}
            layout={layout}
            onClick={() => onPick?.(starter.prompt)}
            selected={value === starter.prompt}
            title={starter.title}
          />
        ))}
      </div>
    </section>
  );
}
