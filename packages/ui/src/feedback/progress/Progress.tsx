import type { ComponentProps } from "react";

import { cn } from "@shared/theme/cn";

type ProgressBase = Omit<ComponentProps<"div">, "children" | "role">;

export type ProgressBarProps = ProgressBase & {
  /** "bar" is the default: a filled track. */
  variant?: "bar";
  /** Completed share from 0 to 100. Ignored while indeterminate. */
  value?: number;
  /**
   * Shows unknown progress. "animated" slides stripes when motion is enabled.
   * "static" and reduced motion show stationary hatching and loading marks.
   */
  indeterminate?: "animated" | "static";
  /** Accessible name for the bar. Required so the state is announced. */
  label: string;
};

export type ProgressSegmentsProps = Omit<ProgressBase, "aria-label"> & {
  /** One short segment per step, with the current one long, as under a carousel. */
  variant: "segments";
  /** Number of steps, from 2 to 5. */
  count: 2 | 3 | 4 | 5;
  /** The current step, counted from 1. */
  active: 1 | 2 | 3 | 4 | 5;
  /** Names the bar. Defaults to "Slide 2 of 4". */
  label?: string;
};

export type ProgressProps = ProgressBarProps | ProgressSegmentsProps;

/**
 * A progress indicator. The default is a linear bar; `variant="segments"` shows steps, such
 * as the position in a carousel. Progress is always announced through aria-valuenow or an
 * indeterminate state, not only through width or motion.
 */
export function Progress(props: ProgressProps) {
  return props.variant === "segments" ? (
    <ProgressSegments {...props} />
  ) : (
    <ProgressBar {...props} />
  );
}

export function ProgressSegment({ active, className }: { active: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block h-1.5 rounded-xs transition-[width,background-color] [transition-duration:calc(var(--transition-medium)*var(--motion-scale,1))] motion-reduce:transition-none",
        active ? "w-10 bg-primary" : "w-3 bg-border",
        className,
      )}
      data-active={active}
    />
  );
}

function ProgressSegments({
  active,
  className,
  count,
  label,
  variant: _variant,
  ...props
}: ProgressSegmentsProps) {
  const current = Math.min(Math.max(active, 1), count);
  const text = `Slide ${current} of ${count}`;

  return (
    <div
      aria-label={label ?? text}
      aria-valuemax={count}
      aria-valuemin={1}
      aria-valuenow={current}
      aria-valuetext={text}
      className={cn("flex items-center gap-s", className)}
      data-slot="progress"
      data-variant="segments"
      role="progressbar"
      {...props}
    >
      {Array.from({ length: count }, (_, index) => (
        <ProgressSegment
          active={index + 1 === current}
          // biome-ignore lint/suspicious/noArrayIndexKey: segments are fixed by position and have no id.
          key={index}
        />
      ))}
    </div>
  );
}

function ProgressBar({
  className,
  value = 0,
  indeterminate,
  label,
  variant: _variant,
  ...props
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const isIndeterminate = indeterminate !== undefined;

  return (
    <div
      aria-label={label}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={isIndeterminate ? undefined : clamped}
      className={cn(
        "relative h-2 w-65 max-w-full overflow-hidden rounded-full",
        !isIndeterminate && "bg-primary/20",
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
              className="motion-progress-stripes absolute inset-0 bg-primary/20 opacity-(--motion-decor)"
              data-slot="progress-stripes"
            />
          ) : null}
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-0 flex items-center justify-center gap-0.5 bg-[repeating-linear-gradient(135deg,color-mix(in_srgb,var(--primary)_45%,transparent)_0_2px,transparent_2px_6px)] [&>span]:size-0.75 [&>span]:bg-primary",
              indeterminate === "animated" && "opacity-[calc(1_-_var(--motion-decor,1))]",
            )}
            data-slot="progress-static-mark"
          >
            <span />
            <span />
            <span />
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
