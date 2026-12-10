import type { SectionHeadingVariant } from "./types";

export const sectionHeadingSizes = {
  display: "text-display",
  "display-lg": "text-display-lg",
  "display-sm": "text-display-sm",
  library: "text-3xl leading-tight @min-[42rem]:text-5xl",
  "library-stat": "text-3xl leading-tight @min-[42rem]:text-5xl",
  standard: "text-section",
  "theme-accent": "text-display-sm",
} satisfies Record<SectionHeadingVariant, string>;

export const responsiveSectionHeadingSizes = {
  display: "text-4xl leading-tight @min-[40rem]:text-5xl @min-[64rem]:text-6xl",
  "display-lg": "text-5xl leading-tight @min-[40rem]:text-6xl @min-[64rem]:text-7xl",
  "display-sm": "text-3xl leading-tight @min-[40rem]:text-4xl @min-[64rem]:text-5xl",
  library: "text-4xl leading-[1.16] @min-[42rem]:text-5xl @min-[64rem]:text-6xl",
  "library-stat":
    "text-4xl leading-[1.16] font-medium tracking-[-0.045em] @min-[48rem]:text-[2.5625rem] @min-[48rem]:leading-[1.16] @min-[72rem]:text-[3.1875rem] @min-[72rem]:leading-[1.16]",
  standard: "text-[1.6875rem] leading-tight @min-[40rem]:text-3xl @min-[64rem]:text-[2.125rem]",
  "theme-accent": "text-3xl leading-tight @min-[40rem]:text-4xl @min-[64rem]:text-5xl",
} satisfies Record<SectionHeadingVariant, string>;
