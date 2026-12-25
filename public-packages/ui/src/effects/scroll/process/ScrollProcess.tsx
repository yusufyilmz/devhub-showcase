"use client";

import { useMediaMatch } from "../../../hooks/useMediaMatch";
import { useMotionPreference } from "../../../motion/useMotionPreference";
import { ScrollProcessPinned } from "./ScrollProcessPinned";
import { ScrollProcessSidebar } from "./ScrollProcessSidebar";
import { StaticSteps } from "./StaticSteps";
import type { ScrollProcessProps } from "./types";

/** Pinned scrolling needs room for a sticky stage: a wide and reasonably tall viewport. */
export const scrollProcessPinnedQuery = "(min-width: 48rem) and (min-height: 36rem)";

/**
 * Explains a sequence of steps. On a wide, tall viewport with motion enabled, the steps are
 * pinned to a sticky stage: normal page scrolling moves an orbit navigator and the step text and
 * media together. Otherwise (narrow, short, reduced motion, or a single step) every step is listed
 * in order with no pinned scroll distance.
 */
export function ScrollProcess({ variant = "orbit", pinnedQuery, ...props }: ScrollProcessProps) {
  if (!props.steps.length) return null;
  return variant === "sidebar" ? (
    <ScrollProcessSidebar {...props} />
  ) : (
    <OrbitProcess {...props} pinnedQuery={pinnedQuery} variant={variant} />
  );
}

function OrbitProcess({
  variant,
  steps,
  label,
  className,
  step,
  defaultStep,
  onStepChange,
  container,
  pinnedQuery = scrollProcessPinnedQuery,
  getStepLabel,
  ...props
}: ScrollProcessProps) {
  const { transitions } = useMotionPreference();
  const pinnedAvailable = useMediaMatch(pinnedQuery);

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
        variant={variant}
        {...props}
      />
    );
  }

  return (
    <StaticSteps
      className={className}
      getStepLabel={getStepLabel}
      label={label}
      steps={steps}
      {...props}
    />
  );
}
