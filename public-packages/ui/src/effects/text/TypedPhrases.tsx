"use client";

import { type HTMLAttributes, useEffect, useState } from "react";

import { useMotionPreference } from "../../motion/useMotionPreference";
import { cn } from "../../styles/cn";

export type TypedPhrasesProps = HTMLAttributes<HTMLSpanElement> & {
  phrases: readonly string[];
  /** Milliseconds for each character typed. Erasing is twice as fast. */
  typeMs?: number;
  /** Milliseconds a finished phrase stays. */
  holdMs?: number;
  loop?: boolean;
  paused?: boolean;
};

/**
 * One phrase after another, typed out. It starts on the whole first phrase, so nothing flashes in,
 * and keeps the room of the longest one. Screen readers get the list once. Reduced motion stays on
 * the first phrase. A looping one needs a way to stop it: pass `paused` from a control.
 */
export function TypedPhrases({
  className,
  holdMs = 1800,
  loop = false,
  paused = false,
  phrases,
  typeMs = 70,
  ...props
}: TypedPhrasesProps) {
  const { decorative } = useMotionPreference();
  const [{ count, erasing, index }, setTyped] = useState(() => ({
    count: Array.from(phrases[0] ?? "").length,
    erasing: false,
    index: 0,
  }));
  // Array.from keeps emoji and other paired characters whole.
  const characters = Array.from(phrases[index % phrases.length] ?? "");
  const whole = !erasing && count >= characters.length;
  const finished = whole && !loop && index >= phrases.length - 1;
  const still = paused || !decorative || phrases.length < 2 || finished;

  useEffect(() => {
    if (still) return;
    const delay = whole ? holdMs : erasing ? typeMs / 2 : typeMs;
    const next = whole
      ? { count, erasing: true, index }
      : !erasing
        ? { count: count + 1, erasing, index }
        : count > 0
          ? { count: count - 1, erasing, index }
          : { count: 0, erasing: false, index: (index + 1) % phrases.length };
    const timer = setTimeout(() => setTyped(next), delay);
    return () => clearTimeout(timer);
  }, [still, whole, erasing, count, index, holdMs, typeMs, phrases.length]);

  const text = decorative ? characters.slice(0, count).join("") : (phrases[0] ?? "");

  return (
    <span {...props} className={cn("inline-block", className)}>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true" className="inline-grid *:col-start-1 *:row-start-1">
        {phrases.map((phrase) => (
          <span className="invisible" key={phrase}>
            {phrase}
          </span>
        ))}
        <span>
          <span data-typed="">{text}</span>
          {!still && (
            <span className="ms-0.5 inline-block h-[1em] w-px translate-y-[0.15em] bg-[var(--typed-caret,currentColor)]" />
          )}
        </span>
      </span>
    </span>
  );
}
