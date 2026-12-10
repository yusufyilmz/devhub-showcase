import type { ComponentProps } from "react";

import { cn } from "cn";

export type CarouselProgressProps = Omit<ComponentProps<"div">, "children"> & {
  /** Number of slides, from 2 to 5. */
  count: 2 | 3 | 4 | 5;
  /** The current slide, counted from 1. */
  active: 1 | 2 | 3 | 4 | 5;
};

/**
 * A slim progress bar for a carousel: the current slide is a long segment and the others are
 * short. Pair it with the slide controls; it does not move slides on its own.
 */
export function CarouselProgress({ count, active, className, ...props }: CarouselProgressProps) {
  const current = Math.min(Math.max(active, 1), count);

  return (
    <div
      aria-label={`Slide ${current} of ${count}`}
      aria-valuemax={count}
      aria-valuemin={1}
      aria-valuenow={current}
      aria-valuetext={`Slide ${current} of ${count}`}
      className={cn("flex items-center gap-2", className)}
      data-slot="carousel-progress"
      role="progressbar"
      {...props}
    >
      {Array.from({ length: count }, (_, index) => (
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 rounded-xs transition-[width,background-color] duration-300 motion-reduce:transition-none",
            index + 1 === current ? "w-10 bg-primary" : "w-3 bg-border",
          )}
          data-active={index + 1 === current}
          // biome-ignore lint/suspicious/noArrayIndexKey: segments are fixed by position and have no id.
          key={index}
        />
      ))}
    </div>
  );
}
