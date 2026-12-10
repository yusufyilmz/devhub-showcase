"use client";

import { type ComponentProps, type ReactNode, useId, useState } from "react";

import { cn } from "cn";
import { ChevronDown } from "lucide-react";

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
        "flex min-w-0 flex-col gap-2 rounded-xl border border-border bg-card p-4 text-card-foreground",
        className,
      )}
      data-slot="card-text-reveal"
      data-state={resolvedState}
      {...props}
    >
      <button
        aria-controls={regionId}
        aria-expanded={open}
        className="flex items-center justify-between gap-2 min-h-9 cursor-pointer rounded-md text-left text-base font-semibold leading-6 focus-visible:outline-2 focus-visible:outline-ring"
        disabled={state !== undefined}
        onClick={() => setInternalOpen((value) => !value)}
        type="button"
      >
        {title}
        <ChevronDown
          aria-hidden
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>
      <div
        className={cn(
          "border-t border-border/60 pt-3 text-sm leading-relaxed text-muted-foreground",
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
