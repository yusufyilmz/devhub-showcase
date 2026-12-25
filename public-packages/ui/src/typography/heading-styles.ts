/**
 * Figma "Gradient accent": text colour fading into the theme colour, left to right.
 * The padding keeps descenders inside the painted area.
 */
export const gradientAccentClass =
  "-mb-[0.12em] bg-linear-to-r/srgb from-foreground from-2% to-primary to-46% bg-clip-text pb-[0.12em] text-transparent";

export type HeadingTextEffect = "glint" | "gradient" | "none";

/**
 * `gradient` pans the theme gradient; `glint` sends a highlight across the heading colour
 * (data-text-effect in effects/interactions.css). Reduced motion holds both.
 */
export function headingTextEffect(effect: HeadingTextEffect) {
  if (effect === "none") return undefined;
  return { "data-effect-allow-continuous": "1", "data-text-effect": effect } as const;
}

/**
 * Keeps descenders inside the painted area of clipped text. The theme's gradient ends on the
 * accent, which can be too pale to read, so headings end on a deeper shade of the primary.
 */
export const textEffectClass =
  "-mb-[0.12em] pb-[0.12em] [--effect-gradient-end:color-mix(in_oklab,var(--primary)_45%,var(--foreground))]";
