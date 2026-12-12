import type { Variants } from "framer-motion";

/**
 * Opt-in marketplace motion vocabulary.
 *
 * Only presentation is animated. Auction outcome, winning bids, refunds and
 * payment completion must come from committed server-authoritative state.
 *
 * Prefer MotionConfig reducedMotion="user" and useReducedMotion() in callers.
 * Pass the resulting boolean into these pure presets for deterministic tests
 * and safe SSR defaults (false until preference is available).
 */
export const motionDuration = {
  fast: 0.15,
  normal: 0.22,
  slow: 0.35,
} as const;

export const motionEase = [0.22, 1, 0.36, 1] as const;

export function revealVariants(reducedMotion: boolean): Variants {
  return {
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      transition: { duration: reducedMotion ? 0 : motionDuration.normal, ease: motionEase },
      y: 0,
    },
  };
}

export function staggerVariants(reducedMotion: boolean): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        delayChildren: 0,
        staggerChildren: reducedMotion ? 0 : 0.055,
      },
    },
  };
}

export function subtleHover(reducedMotion: boolean) {
  return reducedMotion ? { scale: 1, y: 0 } : { scale: 1.015, y: -2 };
}

/**
 * Do not use this to infer auction milestones from a client-side countdown.
 * It provides optional decorative motion only after a confirmed event.
 */
export function acknowledgedPulse(reducedMotion: boolean): Variants {
  return {
    acknowledged: {
      scale: reducedMotion ? 1 : [1, 1.025, 1],
      transition: { duration: reducedMotion ? 0 : motionDuration.slow, ease: motionEase },
    },
    idle: { scale: 1 },
  };
}
