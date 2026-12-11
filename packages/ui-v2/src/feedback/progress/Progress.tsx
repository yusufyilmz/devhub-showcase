import type { ComponentProps } from "react";

import { cn } from "cn";

export type ProgressProps = Omit<ComponentProps<"div">, "role"> & {
  /** Completed share from 0 to 100. Ignored while indeterminate. */
  value?: number;
  /**
   * Shows unknown progress. "animated" slides stripes when motion is enabled.
   * "static" and reduced motion show a stationary ellipsis.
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
        // Unknown progress without motion keeps the live hatching, standing still.
        indeterminate === "static" &&
          "bg-[repeating-linear-gradient(135deg,color-mix(in_srgb,var(--primary)_45%,transparent)_0_2px,transparent_2px_6px)]",
        className,
      )}
      data-indeterminate={indeterminate}
      data-slot="progress"
      role="progressbar"
      {...props}
    >
      {isIndeterminate ? (
        <>
          {indeterminate === "animated" ? (
            <span
              aria-hidden="true"
              className="motion-progress-stripes absolute inset-0 opacity-(--motion-decor)"
              data-slot="progress-stripes"
            />
          ) : null}
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-0 grid place-items-center text-primary text-[10px] leading-none",
              indeterminate === "animated" && "opacity-[calc(1_-_var(--motion-decor,1))]",
            )}
            data-slot="progress-static-mark"
          >
            •••
          </span>
        </>
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 rounded-full bg-primary transition-[width] [transition-duration:calc(var(--transition-medium)*var(--motion-scale,1))]"
          style={{ width: `${clamped}%` }}
        />
      )}
    </div>
  );
}
