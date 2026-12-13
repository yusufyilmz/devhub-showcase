/** Pure scroll-progress helpers for ScrollProcess. No DOM access, so they are unit tested directly. */

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/** The step whose equal share of the scroll progress contains `progress` (0 to 1). */
export function stepIndexForProgress(progress: number, count: number) {
  if (count <= 0) return 0;
  return clamp(Math.floor(clamp(progress, 0, 1) * count), 0, count - 1);
}

/**
 * Rotation in degrees for the orbit wheel. Each step's position is centred on its interval, so
 * the wheel rests on the active step and moves continuously between steps.
 */
export function orbitRotation(progress: number, count: number, stepAngle: number) {
  if (count <= 1) return 0;
  const position = clamp(clamp(progress, 0, 1) * count - 0.5, 0, count - 1);
  return 0 - position * stepAngle;
}

/**
 * Absolute scroll position that centres `stepIndex` in the scroll range of a pinned section.
 * `sectionTop` is the section's position within the scrolling document.
 */
export function scrollTargetForStep({
  count,
  sectionHeight,
  sectionTop,
  stepIndex,
  viewport,
}: {
  count: number;
  sectionHeight: number;
  sectionTop: number;
  stepIndex: number;
  viewport: number;
}) {
  const range = Math.max(sectionHeight - viewport, 0);
  const progress = count > 0 ? (clamp(stepIndex, 0, count - 1) + 0.5) / count : 0;
  return sectionTop + progress * range;
}
