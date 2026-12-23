import { gradientAccentClass } from "../../../typography/heading-styles";
import type { SectionHeadingVariant } from "./types";

const landingSize =
  "text-[length:clamp(34px,4vw,51px)] leading-[1.16] font-medium tracking-[-0.045em] max-[761px]:text-[36px]";

/** Small mono label above marketing-page headings. Overrides the shared `Eyebrow` look. */
export const landingEyebrowClass =
  "flex items-center gap-[9px] font-[family-name:var(--font-geist-mono,ui-monospace),monospace] text-[10px] leading-[1.6] tracking-[0.13em] text-muted-foreground normal-case";

export const sectionHeadingAccentStyles = {
  display: "text-primary",
  "display-lg": "text-primary",
  "display-sm": "text-primary",
  landing: "text-muted-foreground",
  library: "text-muted-foreground",
  "library-stat": "text-muted-foreground",
  standard: "text-primary",
  "theme-accent": gradientAccentClass,
} satisfies Record<SectionHeadingVariant, string>;

export const sectionHeadingSizes = {
  display: "text-display",
  "display-lg": "text-display-lg",
  "display-sm": "text-display-sm",
  landing: landingSize,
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
  landing: landingSize,
  library:
    "text-4xl leading-[1.16] font-medium tracking-[-0.045em] @min-[33rem]:text-[2.5625rem] @min-[37rem]:text-[3.1875rem]",
  "library-stat":
    "text-4xl leading-[1.16] font-medium tracking-[-0.045em] @min-[48rem]:text-[2.5625rem] @min-[72rem]:text-[3.1875rem]",
  standard: sectionSize,
  "theme-accent": sectionSize,
} satisfies Record<SectionHeadingVariant, string>;
