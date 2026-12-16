import type { ReactNode } from "react";

import { cn } from "@shared/theme/cn";

export type TimelineItemProps = {
  children: ReactNode;
  className?: string;
  /** Marks the event that is happening now. It gets the primary marker. */
  current?: boolean;
};

export type TimelineHeaderProps = {
  children: ReactNode;
  className?: string;
};

export type TimelineBodyProps = {
  children: ReactNode;
  className?: string;
};

/** One event on a Timeline, with a marker and a connector to the next event. */
export function TimelineItem({ children, className, current = false }: TimelineItemProps) {
  return (
    <li
      aria-current={current ? "step" : undefined}
      className={cn(
        "relative min-w-0 pb-(--spacing-xl) ps-(--spacing-xl) last:pb-0",
        "before:absolute before:start-[7px] before:top-[22px] before:bottom-0 before:w-0.5 before:rounded-full before:bg-linear-to-b before:from-primary before:to-border before:content-[''] last:before:hidden",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute start-0 top-1 flex size-4 items-center justify-center rounded-full border-[1.5px] bg-card",
          current
            ? "border-primary shadow-[0_0_6px_2px_color-mix(in_srgb,var(--primary)_calc(20%*var(--shadow-level,1)),transparent)]"
            : "border-border",
        )}
      >
        <span
          className={cn("size-1.5 rounded-full", current ? "bg-primary" : "bg-muted-foreground")}
        />
      </span>
      <div className="flex min-w-0 flex-col gap-s">{children}</div>
    </li>
  );
}

/** The title of a TimelineItem. */
export function TimelineHeader({ children, className }: TimelineHeaderProps) {
  return (
    <div
      className={cn("text-base leading-6 font-semibold tracking-tight text-foreground", className)}
    >
      {children}
    </div>
  );
}

/** The supporting text of a TimelineItem. */
export function TimelineBody({ children, className }: TimelineBodyProps) {
  return (
    <div className={cn("text-sm leading-[22px] text-muted-foreground", className)}>{children}</div>
  );
}
