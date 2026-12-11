"use client";

import type { ReactNode } from "react";

import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  useIsPresent,
  type Variants,
} from "framer-motion";

import { motionDurations, motionEasings } from "../tokens";
import { useMotionPreference } from "../useMotionPreference";

const presets = {
  expand: {
    duration: "medium",
    variants: { hidden: { height: 0, opacity: 0 }, visible: { height: "auto", opacity: 1 } },
  },
  fade: { duration: "fast", variants: { hidden: { opacity: 0 }, visible: { opacity: 1 } } },
  scale: {
    duration: "fast",
    variants: { hidden: { opacity: 0, scale: 0.97 }, visible: { opacity: 1, scale: 1 } },
  },
  slide: {
    duration: "medium",
    variants: { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } },
  },
  toast: {
    duration: "medium",
    variants: { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } },
  },
} satisfies Record<string, { duration: keyof typeof motionDurations; variants: Variants }>;

export type MotionPresenceProps = {
  show: boolean;
  preset?: keyof typeof presets;
  className?: string;
  onExitComplete?: () => void;
  children: ReactNode;
};

/**
 * Animates content in and out. Use a CSS preset when nothing needs to animate on removal.
 * Content shown on first render does not animate, so server HTML is visible.
 */
export function MotionPresence({
  show,
  preset = "fade",
  className,
  onExitComplete,
  children,
}: MotionPresenceProps) {
  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence initial={false} onExitComplete={onExitComplete}>
        {show && (
          <PresenceItem className={className} key="presence" preset={preset}>
            {children}
          </PresenceItem>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}

function PresenceItem({
  preset,
  className,
  children,
}: Pick<MotionPresenceProps, "className" | "children"> & { preset: keyof typeof presets }) {
  const present = useIsPresent();
  const { transitions } = useMotionPreference();
  const { duration, variants } = presets[preset];
  return (
    <m.div
      animate="visible"
      className={className}
      exit="hidden"
      inert={!present}
      initial="hidden"
      style={preset === "expand" ? { overflow: "hidden" } : undefined}
      transition={{
        duration: transitions ? motionDurations[duration] / 1000 : 0,
        ease: motionEasings.standard,
      }}
      variants={variants}
    >
      {children}
    </m.div>
  );
}
