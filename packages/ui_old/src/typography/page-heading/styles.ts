import type { PageHeadingRole } from "./types";

export const pageHeadingTitleStyles = {
  "app-page":
    "text-[1.875rem] leading-[1.17] tracking-[-0.03em] @min-[36rem]:text-[2.125rem] @min-[36rem]:leading-[1.15]",
  "centered-page": "text-2xl leading-tight @min-[36rem]:text-4xl",
  cinematic:
    "text-4xl leading-[1.1] @min-[48rem]:text-[3.75rem] @min-[64rem]:text-[5.5rem] @min-[64rem]:leading-none",
  landing:
    "text-[3.875rem] leading-[1.02] font-[550] tracking-[-0.065em] @min-[48rem]:text-[4.0625rem] @min-[64rem]:text-[5.625rem]",
  standard: "text-3xl leading-[1.08] @min-[36rem]:text-4xl @min-[64rem]:text-5xl",
  "standard-accent": "text-3xl leading-[1.08] @min-[36rem]:text-4xl @min-[64rem]:text-5xl",
} satisfies Record<Exclude<PageHeadingRole, "off">, string>;
