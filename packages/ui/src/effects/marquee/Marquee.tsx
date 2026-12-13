"use client";

import { type CSSProperties, useState } from "react";

import { Pause, Play } from "lucide-react";

import { Button } from "../../actions/button";
import { cn } from "../../theme/cn";
import type { MarqueeProps } from "./types";

// Each copy fills at least the whole strip, so a short list still loops without a gap.
const copy =
  "flex min-w-[100cqw] shrink-0 items-center justify-around gap-xl pe-(--spacing-xl) motion-reduce:min-w-0 motion-reduce:flex-wrap";

/**
 * A strip of items that scrolls in a loop (data-marquee in effects/interactions.css). It pauses on
 * hover, keyboard focus and from its button. Reduced motion shows one copy, wrapped and still.
 */
export function Marquee({
  children,
  className,
  duration,
  label,
  pauseLabel = `Pause ${label}`,
  playLabel = `Play ${label}`,
  ...props
}: MarqueeProps) {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;

  return (
    <section
      aria-label={label}
      className={cn("flex min-w-0 items-center gap-sm", className)}
      data-slot="marquee"
      {...props}
    >
      <div className="group/track @container min-w-0 flex-1 overflow-hidden py-2">
        <div
          className="flex w-max group-focus-within/track:[animation-play-state:paused]! group-hover/track:[animation-play-state:paused]! motion-reduce:w-auto"
          data-effect-allow-continuous="1"
          data-marquee=""
          data-paused={paused}
          style={duration ? ({ "--marquee-duration": `${duration}s` } as CSSProperties) : undefined}
        >
          <div className={copy}>{children}</div>
          <div
            aria-hidden="true"
            className={cn(copy, "motion-reduce:hidden")}
            data-marquee-copy
            inert
          >
            {children}
          </div>
        </div>
      </div>
      <Button
        aria-label={paused ? playLabel : pauseLabel}
        className="motion-reduce:hidden"
        onClick={() => setPaused(!paused)}
        size="icon-sm"
        type="button"
        variant="ghost"
      >
        <Icon aria-hidden />
      </Button>
    </section>
  );
}
