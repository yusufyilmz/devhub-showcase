export const pageHeaderStyles = {
  actions: "flex min-w-0 flex-wrap items-center gap-s",
  breadcrumb: "min-w-0 text-sm leading-normal text-muted-foreground wrap-anywhere",
  composition: "@container grid w-full min-w-0 gap-md text-foreground",
  description: "text-sm leading-normal text-muted-foreground wrap-anywhere",
  element1: "sticky top-0 z-50 w-full min-w-0 text-center",
  element2: "mx-auto flex max-w-3xl flex-col items-center gap-xs px-md text-foreground",
  element3:
    "text-2xl leading-tight font-semibold tracking-tight text-balance wrap-anywhere sm:text-4xl",
  element4:
    "max-w-prose text-sm leading-relaxed text-pretty text-muted-foreground wrap-anywhere sm:text-base",
  eyebrow: "text-xs leading-normal text-muted-foreground wrap-anywhere",
  heading: "grid min-w-0 gap-xs",
  title:
    "text-[1.875rem] leading-[1.17] font-semibold tracking-[-0.03em] text-balance wrap-anywhere @min-[36rem]:text-[2.125rem] @min-[36rem]:leading-[1.15]",
} as const;
