import type { ComponentProps } from "react";

import { cn } from "cn";

export type ProgressProps = Omit<ComponentProps<"div">, "role"> & {
  /** Completed share from 0 to 100. Ignored while indeterminate. */
  value?: number;
  /**
   * Shows unknown progress. "animated" slides a pattern (stops under reduced
   * motion); "static" shows striped marks that never move.
   */
  indeterminate?: "animated" | "static";
  /** Accessible name for the bar. Required so the state is announced. */
  label: string;
};

/**
 * A linear progress bar. Progress is always announced through aria-valuenow or
 * an indeterminate state, not only through the bar's width or motion.
 */
export function Progress({ className, value = 0, indeterminate, label, ...props }: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const isIndeterminate = indeterminate !== undefined;

  return (
    <div
      aria-label={label}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={isIndeterminate ? undefined : clamped}
      className={cn(
        "relative h-2 w-[260px] max-w-full overflow-hidden rounded-full bg-primary/20",
        className,
      )}
      data-indeterminate={indeterminate}
      data-slot="progress"
      role="progressbar"
      {...props}
    >
      {isIndeterminate ? (
        indeterminate === "static" ? (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[repeating-linear-gradient(-45deg,var(--color-primary)_0_4px,transparent_4px_8px)]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-2/5 rounded-full bg-primary motion-slide"
          />
        )
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 rounded-full bg-primary transition-[width] duration-300"
          style={{ width: `${clamped}%` }}
        />
      )}
    </div>
  );
}
