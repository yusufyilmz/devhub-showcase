"use client";

import { type HTMLAttributes, useCallback, useEffect, useState } from "react";

import { useMotionPreference } from "../../motion/useMotionPreference";
import { cn } from "../../styles/cn";
import { useScrollWatch } from "../scroll";

export type StatCounterProps = HTMLAttributes<HTMLSpanElement> & {
  value: number;
  /** Where counting starts. */
  from?: number;
  /** Milliseconds. */
  duration?: number;
  format?: Intl.NumberFormatOptions;
  /** Set it when server and browser languages can differ, so both write the number the same way. */
  locale?: string;
  prefix?: string;
  suffix?: string;
};

/** Fast at first, then settling onto the value. */
const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

/**
 * A figure that counts up when it is first scrolled to. Screen readers get the final value, and
 * the space it will need is held from the start. Reduced motion shows the value at once.
 */
export function StatCounter({
  className,
  duration = 1600,
  format,
  from = 0,
  locale = "en-US",
  prefix = "",
  suffix = "",
  value,
  ...props
}: StatCounterProps) {
  const { decorative } = useMotionPreference();
  const [seen, setSeen] = useState(false);
  const [current, setCurrent] = useState(from);

  const read = useCallback((scroller: HTMLElement | null, anchor: HTMLSpanElement) => {
    const bottom = scroller?.getBoundingClientRect().bottom ?? window.innerHeight;
    if (anchor.getBoundingClientRect().top <= bottom) setSeen(true);
  }, []);
  const ref = useScrollWatch<HTMLSpanElement>(read);

  useEffect(() => {
    if (!seen || !decorative) return;
    let frame = 0;
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now;
      const progress = Math.min(1, (now - start) / Math.max(1, duration));
      setCurrent(from + (value - from) * easeOut(progress));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [seen, decorative, from, value, duration]);

  // Keep as many decimals on the way up as the finished number has.
  const formatter = new Intl.NumberFormat(locale, format);
  const final = formatter.format(value);
  const fraction = formatter.formatToParts(value).find((part) => part.type === "fraction");
  const counting = new Intl.NumberFormat(locale, {
    ...format,
    maximumFractionDigits: fraction?.value.length ?? 0,
    minimumFractionDigits: fraction?.value.length ?? 0,
  });
  const shown = decorative && current !== value ? counting.format(current) : final;

  return (
    <span {...props} className={cn("inline-block tabular-nums", className)} ref={ref}>
      <span className="sr-only">{`${prefix}${final}${suffix}`}</span>
      <span
        aria-hidden="true"
        className="inline-grid justify-items-end *:col-start-1 *:row-start-1"
      >
        <span className="invisible">{`${prefix}${final}${suffix}`}</span>
        <span>
          {prefix}
          <span data-stat-value="">{shown}</span>
          {suffix}
        </span>
      </span>
    </span>
  );
}
