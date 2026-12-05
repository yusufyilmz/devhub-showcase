import { describe, expect, it } from "vitest";

import {
  acknowledgedPulse,
  motionDuration,
  revealVariants,
  staggerVariants,
  subtleHover,
} from "./motion";

describe("marketplace motion presets", () => {
  it("keeps standard transitions within the visual design budget", () => {
    expect(motionDuration.fast).toBeGreaterThanOrEqual(0.15);
    expect(motionDuration.slow).toBeLessThanOrEqual(0.35);
    expect(revealVariants(false).hidden).toEqual({ opacity: 0, y: 12 });
    expect(staggerVariants(false).visible).toMatchObject({
      transition: { staggerChildren: 0.055 },
    });
  });

  it("keeps content visible and transitions instant for reduced motion", () => {
    expect(revealVariants(true)).toEqual({
      hidden: { opacity: 1, y: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0, ease: [0.22, 1, 0.36, 1] },
        y: 0,
      },
    });
    expect(staggerVariants(true).visible).toMatchObject({
      transition: { delayChildren: 0, staggerChildren: 0 },
    });
    expect(subtleHover(true)).toEqual({ scale: 1, y: 0 });
    expect(acknowledgedPulse(true).acknowledged).toMatchObject({
      scale: 1,
      transition: { duration: 0 },
    });
  });

  it("does not contain auction or payment status assumptions", () => {
    expect(subtleHover(false)).toEqual({ scale: 1.015, y: -2 });
    expect(acknowledgedPulse(false).acknowledged).toMatchObject({
      scale: [1, 1.025, 1],
      transition: { duration: motionDuration.slow },
    });
  });
});
