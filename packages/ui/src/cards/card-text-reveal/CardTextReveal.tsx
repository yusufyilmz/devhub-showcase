"use client";

import { type ComponentProps, type ReactNode, useId, useState } from "react";

import { ChevronDown } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";

export type CardTextRevealState = "closed" | "open";

export type CardTextRevealProps = Omit<ComponentProps<"article">, "title"> & {
  /** Figma `state`. Pass it to hold the card open or closed, for previews and documentation. */
  state?: CardTextRevealState;
  /** Start open when `state` is not given. */
  defaultOpen?: boolean;
  /** Heading that stays visible. It is also the toggle's accessible name. */
  title: ReactNode;
  /** Revealed text. */
  children: ReactNode;
};

/**
 * A card whose body text opens from a button. The button reports `aria-expanded`, so keyboard,
 * touch and pointer users all reach the same text.
 */
export function CardTextReveal({
  children,
  className,
  defaultOpen = false,
  state,
  title,
  ...props
}: CardTextRevealProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const regionId = useId();
  const open = state ? state === "open" : internalOpen;
  const resolvedState: CardTextRevealState = open ? "open" : "closed";

  return (
    <article
      className={cn(
        "flex min-w-0 flex-col gap-sm rounded-lg border border-border bg-card text-card-foreground shadow-md",
        className,
      )}
      data-slot="card-text-reveal"
      data-state={resolvedState}
      {...props}
    >
      <Button
        aria-controls={regionId}
        aria-expanded={open}
        className="flex items-center justify-between gap-s cursor-pointer rounded-lg px-sm py-s text-left text-sm font-medium leading-4.5 focus-visible:outline-2 focus-visible:outline-ring"
        disabled={state !== undefined}
        onClick={() => setInternalOpen((value) => !value)}
        type="button"
        unstyled
      >
        {title}
        <ChevronDown
          aria-hidden
          className={cn(
            "size-4 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:duration-[calc(var(--transition-medium)*var(--motion-scale,1))]",
            open && "rotate-180",
          )}
        />
      </Button>
      <div
        className={cn(
          "-mt-(--spacing-s) px-sm pb-(--spacing-s) text-sm leading-4.5 text-muted-foreground",
          open && "motion-expand",
        )}
        hidden={!open}
        id={regionId}
      >
        {children}
      </div>
    </article>
  );
}
