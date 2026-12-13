"use client";

import "./marquee.css";

import { type CSSProperties, useState } from "react";

import { Pause, Play } from "lucide-react";

import { Button } from "../../actions/button";
import { cn } from "../../theme/cn";
import type { MarqueeProps } from "./types";

/**
 * A strip of items that scrolls in a loop (data-marquee in effects/interactions.css). It pauses on
 * hover, keyboard focus and from its button. Reduced motion shows one copy, wrapped and still.
 */
export function Marquee({
  children,
  className,
  direction = "left",
  duration,
  variant = "plain",
  fadeEdges = variant !== "plain",
  label,
  pauseLabel = `Pause ${label}`,
  playLabel = `Play ${label}`,
  ...props
}: MarqueeProps) {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;
  const loop = duration && Number.isFinite(duration) && duration > 0 ? duration : undefined;

  return (
    <section
      aria-label={label}
      className={cn("flex min-w-0 items-center gap-sm", className)}
      data-direction={direction}
      data-fade-edges={fadeEdges}
      data-slot="marquee"
      data-variant={variant}
      {...props}
    >
      <div className="@container min-w-0 flex-1 overflow-clip py-2" data-slot="marquee-viewport">
        <div
          className="flex"
          data-effect-allow-continuous="1"
          data-marquee=""
          data-paused={paused}
          style={loop ? ({ "--marquee-duration": `${loop}s` } as CSSProperties) : undefined}
        >
          <div data-slot="marquee-items">{children}</div>
          <div aria-hidden="true" data-marquee-copy data-slot="marquee-items" inert>
            {children}
          </div>
        </div>
      </div>
      <Button
        aria-label={paused ? playLabel : pauseLabel}
        className="rounded-full"
        onClick={() => setPaused(!paused)}
        presentation="icon"
        type="button"
        variant="ghost"
      >
        <Icon aria-hidden />
      </Button>
    </section>
  );
}
