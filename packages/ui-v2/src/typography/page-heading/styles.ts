import { gradientAccentClass } from "../section-heading/styles";
import type { PageHeadingRole } from "./types";

type TitledRole = Exclude<PageHeadingRole, "off">;

export const pageHeadingTitleStyles = {
  "app-page":
    "text-[1.875rem] leading-[1.17] tracking-[-0.03em] @min-[36rem]:text-[2.125rem] @min-[36rem]:leading-[1.15]",
  "centered-page": "text-2xl leading-tight @min-[36rem]:text-4xl @min-[36rem]:leading-tight",
  cinematic:
    "text-4xl leading-[1.1] @min-[33rem]:text-[3.75rem] @min-[33rem]:leading-[1.06] @min-[38rem]:text-[5.5rem] @min-[38rem]:leading-none",
  landing:
    "text-[3.875rem] leading-[1.02] font-medium tracking-[-0.065em] @min-[27rem]:text-[4.0625rem] @min-[34rem]:text-[5.625rem]",
  standard: "text-3xl leading-[1.08] @min-[36rem]:text-4xl @min-[64rem]:text-5xl",
  "standard-accent": "text-3xl leading-[1.08] @min-[36rem]:text-4xl @min-[64rem]:text-5xl",
} satisfies Record<TitledRole, string>;

export const pageHeadingAccentStyles = {
  "app-page": "text-primary",
  "centered-page": "text-primary",
  cinematic: gradientAccentClass,
  landing: "text-[color:color-mix(in_srgb,var(--foreground)_76%,var(--primary))]",
  standard: "text-primary",
  "standard-accent": gradientAccentClass,
} satisfies Record<TitledRole, string>;

/** Space between the header's blocks. */
export const pageHeadingGaps = {
  "app-page": "gap-md",
  "centered-page": "gap-sm",
  cinematic: "gap-lg",
  landing: "gap-xl",
  off: "gap-md",
  standard: "gap-md",
  "standard-accent": "gap-md",
} satisfies Record<PageHeadingRole, string>;

/** Space between the eyebrow, title and description. */
export const pageHeadingIntroGaps = {
  "app-page": "gap-xs",
  "centered-page": "gap-xs",
  cinematic: "gap-md",
  landing: "gap-[1.5625rem]",
  standard: "gap-xs",
  "standard-accent": "gap-xs",
} satisfies Record<TitledRole, string>;
