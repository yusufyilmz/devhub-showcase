"use client";

import { type ReactNode, useState } from "react";

import { Pause, Play } from "lucide-react";

import { Button } from "../../actions/button";
import { TypedPhrases } from "../../effects/text";
import { useMotionPreference } from "../../motion/useMotionPreference";
import { cn } from "../../styles/cn";
import { gradientAccentClass } from "../../typography/heading-styles";
import type { HeroBlockProps } from "./types";

type HeroHeadingProps = Pick<
  HeroBlockProps,
  "actions" | "headingLevel" | "phraseLabels" | "phrases" | "title"
> & {
  id: string;
  /** Copy between the heading and the actions. */
  children?: ReactNode;
  className?: string;
  accentClassName?: string;
  actionsClassName?: string;
};

// The gradient makes the text color transparent, so the caret needs a color of its own.
const typedAccentClass = `${gradientAccentClass} [--typed-caret:var(--primary)]`;

const defaultLabels = { pause: "Pause headline", play: "Play headline" };

/**
 * A hero's heading, copy and actions. `phrases` type out on a second line, with a pause control
 * beside the actions. It has no wrapper, so the layout around it spaces and aligns each part.
 */
export function HeroHeading({
  accentClassName = typedAccentClass,
  actions,
  actionsClassName,
  children,
  className,
  headingLevel: Heading = "h2",
  id,
  phraseLabels = defaultLabels,
  phrases = [],
  title,
}: HeroHeadingProps) {
  const [paused, setPaused] = useState(false);
  const { decorative } = useMotionPreference();
  // One phrase or reduced motion leaves nothing to pause.
  const moving = decorative && phrases.length > 1;
  const Icon = paused ? Play : Pause;
  return (
    <>
      <Heading className={className} id={id}>
        {title}
        {phrases.length > 0 && (
          <span className={cn("block", accentClassName)}>
            <TypedPhrases loop paused={paused} phrases={phrases} />
          </span>
        )}
      </Heading>
      {children}
      {(actions || moving) && (
        <div className={actionsClassName}>
          {actions}
          {moving && (
            <Button
              aria-label={paused ? phraseLabels.play : phraseLabels.pause}
              onClick={() => setPaused((value) => !value)}
              presentation="icon"
              variant="ghost"
            >
              <Icon aria-hidden="true" />
            </Button>
          )}
        </div>
      )}
    </>
  );
}
