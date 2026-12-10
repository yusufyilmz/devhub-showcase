import type { SectionHeadingVariant } from "./types";

/**
 * Figma "Gradient accent": text colour fading into the theme colour, left to right.
 * The padding keeps descenders inside the painted area.
 */
export const gradientAccentClass =
  "-mb-[0.12em] bg-linear-to-r/srgb from-foreground from-2% to-primary to-46% bg-clip-text pb-[0.12em] text-transparent";

export const sectionHeadingAccentStyles = {
  display: "text-primary",
  "display-lg": "text-primary",
  "display-sm": "text-primary",
  library: "text-muted-foreground",
  "library-stat": "text-muted-foreground",
  standard: "text-primary",
  "theme-accent": gradientAccentClass,
} satisfies Record<SectionHeadingVariant, string>;

export const sectionHeadingSizes = {
  display: "text-display",
  "display-lg": "text-display-lg",
  "display-sm": "text-display-sm",
  library: "text-3xl leading-tight @min-[42rem]:text-5xl",
  "library-stat": "text-3xl leading-tight @min-[42rem]:text-5xl",
  standard: "text-section",
  "theme-accent": "text-display-sm",
} satisfies Record<SectionHeadingVariant, string>;

/*
 * Figma `-mobile`, `-desktop` and `-wide` types. They follow the width of the heading's own
 * column, so a section looks right inside a narrow one.
 */
const sectionSize =
  "text-[1.6875rem] leading-[1.15] @min-[33rem]:text-[1.92rem] @min-[48rem]:text-[2.625rem]";

export const responsiveSectionHeadingSizes = {
  display: "text-4xl leading-[1.15] @min-[33rem]:text-[2.88rem] @min-[48rem]:text-[3.75rem]",
  "display-lg": "text-4xl leading-[1.15] @min-[33rem]:text-[2.88rem] @min-[48rem]:text-[4rem]",
  "display-sm":
    "text-[2rem] leading-[1.15] @min-[33rem]:text-[2.56rem] @min-[48rem]:text-[3.25rem]",
  library:
    "text-4xl leading-[1.16] font-medium tracking-[-0.045em] @min-[33rem]:text-[2.5625rem] @min-[37rem]:text-[3.1875rem]",
  "library-stat":
    "text-4xl leading-[1.16] font-medium tracking-[-0.045em] @min-[48rem]:text-[2.5625rem] @min-[72rem]:text-[3.1875rem]",
  standard: sectionSize,
  "theme-accent": sectionSize,
} satisfies Record<SectionHeadingVariant, string>;
