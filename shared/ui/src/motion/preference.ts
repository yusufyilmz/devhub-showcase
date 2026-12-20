export type MotionPreferenceInput = {
  /** The device's `prefers-reduced-motion: reduce`. */
  reducedMotion: boolean;
  transition?: string;
  animation?: string;
};

export type MotionPreference = {
  /** State changes, entrances and exits may move. */
  transitions: boolean;
  /** Decorative loops and sweeps may run. */
  decorative: boolean;
};

export function resolveMotion({
  reducedMotion,
  transition,
  animation,
}: MotionPreferenceInput): MotionPreference {
  return {
    decorative: !reducedMotion && animation !== "none",
    transitions: !reducedMotion && transition !== "none",
  };
}
