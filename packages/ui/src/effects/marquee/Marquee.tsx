"use client";

import "./marquee.css";

import { type CSSProperties, useState } from "react";

import { Pause, Play } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Background } from "../../layout/background";
import { surfaceText } from "../../layout/background/styles";
import type { MarqueeProps } from "./types";

const presets = {
  plain: { material: "none", shadow: "none", surface: "transparent" },
  ribbon: { material: "none", shadow: "md", surface: "primary" },
  tinted: { material: "iridescent", shadow: "none", surface: "card" },
} as const satisfies Record<
  NonNullable<MarqueeProps["variant"]>,
  Required<Pick<MarqueeProps, "material" | "shadow" | "surface">>
>;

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
  gradient,
  label,
  material,
  pauseLabel = `Pause ${label}`,
  playLabel = `Play ${label}`,
  shadow,
  surface,
  ...props
}: MarqueeProps) {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;
  const loop = duration && Number.isFinite(duration) && duration > 0 ? duration : undefined;
  const preset = presets[variant];
  const appearance = {
    gradient,
    material: material ?? preset.material,
    shadow: shadow ?? preset.shadow,
    surface: surface ?? preset.surface,
  };
  const decorated =
    appearance.surface !== "transparent" ||
    appearance.material !== "none" ||
    appearance.shadow !== "none" ||
    Boolean(gradient);
  // A material paints its own neutral surface; solid fills use the paired foreground.
  const text =
    appearance.material !== "none"
      ? surfaceText.card
      : appearance.surface === "transparent"
        ? undefined
        : surfaceText[appearance.surface];

  return (
    <section
      aria-label={label}
      className={cn(
        "relative isolate flex min-w-0 items-center gap-sm",
        variant === "ribbon" ? "px-md py-sm" : (decorated || variant === "tinted") && "px-sm py-s",
        text,
        className,
      )}
      data-decorated={decorated}
      data-direction={direction}
      data-fade-edges={fadeEdges}
      data-slot="marquee"
      data-variant={variant}
      {...props}
    >
      {decorated && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <Background {...appearance} className="size-full" radius="none" />
        </div>
      )}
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
