"use client";

import { useMotionPreference } from "../../motion/useMotionPreference";
import { ScrollProcessPinned } from "./ScrollProcessPinned";
import { StaticSteps } from "./StaticSteps";
import type { ScrollProcessProps } from "./types";
import { useMediaMatch } from "./useMediaMatch";

/** Pinned scrolling needs room for a sticky stage: a wide and reasonably tall viewport. */
export const scrollProcessPinnedQuery = "(min-width: 48rem) and (min-height: 36rem)";

/**
 * Explains a sequence of steps. On a wide, tall viewport with motion enabled, the steps are
 * pinned to a sticky stage: normal page scrolling moves an orbit navigator and the step text and
 * media together. Otherwise (narrow, short, reduced motion, or a single step) every step is listed
 * in order with no pinned scroll distance.
 */
export function ScrollProcess({
  steps,
  label,
  className,
  step,
  defaultStep,
  onStepChange,
  container,
  getStepLabel,
  ...props
}: ScrollProcessProps) {
  const { transitions } = useMotionPreference();
  const pinnedAvailable = useMediaMatch(scrollProcessPinnedQuery);

  if (steps.length === 0) return null;

  if (transitions && pinnedAvailable && steps.length > 1) {
    return (
      <ScrollProcessPinned
        className={className}
        container={container}
        defaultStep={defaultStep}
        getStepLabel={getStepLabel}
        label={label}
        onStepChange={onStepChange}
        step={step}
        steps={steps}
        {...props}
      />
    );
  }

  return <StaticSteps className={className} label={label} steps={steps} {...props} />;
}
