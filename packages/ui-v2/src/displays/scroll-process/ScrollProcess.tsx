// biome-ignore-all lint/a11y/useSemanticElements: the steps form a named group, not form fields, so fieldset would imply controls.
"use client";

import { useCallback, useSyncExternalStore } from "react";

import { cn } from "cn";

import { useMotionPreference } from "../../motion/useMotionPreference";
import { ScrollProcessPinned } from "./ScrollProcessPinned";
import type { ScrollProcessProps, ScrollProcessStep } from "./types";

/** Pinned scrolling needs room for a sticky stage: a wide and reasonably tall viewport. */
export const scrollProcessPinnedQuery = "(min-width: 48rem) and (min-height: 36rem)";

function useMediaMatch(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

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
  formatCounter,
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
        formatCounter={formatCounter}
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

function StaticSteps({
  steps,
  label,
  className,
  ...props
}: {
  steps: ScrollProcessStep[];
  label: string;
  className?: string;
} & Omit<ScrollProcessProps, "steps" | "label" | "className">) {
  return (
    <div
      aria-label={label}
      className={cn("grid min-w-0 gap-lg", className)}
      data-mode="static"
      data-slot="scroll-process"
      role="group"
      {...props}
    >
      <ol className="m-0 grid list-none gap-lg p-0">
        {steps.map((item, index) => (
          <li className="grid min-w-0 gap-s" data-slot="scroll-process-step" key={item.id}>
            <span aria-hidden="true" className="text-sm font-medium text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
            {item.description ? (
              <div className="text-sm text-muted-foreground">{item.description}</div>
            ) : null}
            {item.media}
          </li>
        ))}
      </ol>
    </div>
  );
}
