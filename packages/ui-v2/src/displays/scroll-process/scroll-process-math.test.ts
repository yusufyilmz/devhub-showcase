import { describe, expect, it } from "vitest";

import { orbitRotation, scrollTargetForStep, stepIndexForProgress } from "./scroll-process-math";

describe("stepIndexForProgress", () => {
  it("gives every step an equal share of the scroll progress", () => {
    const indexes = [0, 0.2, 0.34, 0.5, 0.67, 0.99].map((p) => stepIndexForProgress(p, 3));
    expect(indexes).toEqual([0, 0, 1, 1, 2, 2]);
  });

  it("includes the first and last step and clamps progress outside 0 to 1", () => {
    expect(stepIndexForProgress(-0.5, 4)).toBe(0);
    expect(stepIndexForProgress(1, 4)).toBe(3);
    expect(stepIndexForProgress(1.5, 4)).toBe(3);
  });

  it("returns 0 when there are no steps", () => {
    expect(stepIndexForProgress(0.5, 0)).toBe(0);
  });
});

describe("orbitRotation", () => {
  it("is 0 at the start and stops at the last step", () => {
    expect(orbitRotation(0, 3, 40)).toBe(0);
    expect(orbitRotation(1, 3, 40)).toBe(-80);
  });

  it("is centred on each step's interval, so the rotation matches the selected step", () => {
    // Progress 0.5 is the middle of step 1 of 3, which sits one step past the start.
    expect(orbitRotation(0.5, 3, 40)).toBeCloseTo(-40);
  });

  it("moves continuously between steps", () => {
    expect(orbitRotation(0.4, 3, 40)).toBeCloseTo(-28);
  });
});

describe("scrollTargetForStep", () => {
  // The section starts 1000px into the document, is 3000px tall, and the viewport is 800px.
  const section = { sectionHeight: 3000, sectionTop: 1000, viewport: 800 };

  it("aims at the middle of each step's progress interval along the scroll range", () => {
    // Scroll range is 3000 - 800 = 2200px. Step 0 of 3 centres at progress 1/6.
    expect(scrollTargetForStep({ ...section, count: 3, stepIndex: 0 })).toBeCloseTo(
      1000 + (1 / 6) * 2200,
    );
    expect(scrollTargetForStep({ ...section, count: 3, stepIndex: 2 })).toBeCloseTo(
      1000 + (5 / 6) * 2200,
    );
  });

  it("returns the section top when there is nothing to scroll", () => {
    expect(
      scrollTargetForStep({
        count: 2,
        sectionHeight: 600,
        sectionTop: 40,
        stepIndex: 1,
        viewport: 800,
      }),
    ).toBe(40);
  });
});
