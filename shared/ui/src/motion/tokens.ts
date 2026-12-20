/** Milliseconds. The shared theme's `--transition-*` variables are the source; a test keeps parity. */
export const motionDurations = {
  base: 200,
  fast: 150,
  medium: 300,
  slow: 500,
  smooth: 400,
} as const;

export const motionEasings = {
  emphasized: [0.34, 1.56, 0.64, 1],
  standard: [0.4, 0, 0.2, 1],
} as const;
