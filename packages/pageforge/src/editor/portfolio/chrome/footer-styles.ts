export const footerStyles = {
  action:
    "inline-flex min-h-8 max-w-full items-center gap-xs text-sm font-medium text-primary underline-offset-4 hover:underline [&>svg]:shrink-0",
  /** Slot 4: the MyDevStudio block on user pages, right-aligned from tablet up. */
  attribution:
    "col-span-full grid min-w-0 content-start justify-items-start gap-xs border-t border-border/70 pt-lg @min-[48rem]:col-span-3 @min-[48rem]:justify-items-end @min-[48rem]:border-t-0 @min-[48rem]:pt-0 @min-[48rem]:text-end",
  /** Slot 1: the page owner's brand, tagline and action. */
  brand:
    "col-span-full grid min-w-0 content-start justify-items-start gap-sm text-base font-semibold wrap-anywhere [&_a:not(.home-brand)]:underline-offset-4 [&_a:not(.home-brand):hover]:underline",
  brandSpan: {
    4: "@min-[48rem]:col-span-4",
    5: "@min-[48rem]:col-span-5",
    6: "@min-[48rem]:col-span-6",
    7: "@min-[48rem]:col-span-7",
    8: "@min-[48rem]:col-span-8",
    9: "@min-[48rem]:col-span-9",
    10: "@min-[48rem]:col-span-10",
    11: "@min-[48rem]:col-span-11",
    12: "@min-[48rem]:col-span-12",
  },
  credit:
    "m-0 flex flex-wrap items-center justify-between gap-x-(--spacing-md) gap-y-(--spacing-xs) border-t border-border/70 py-md text-xs leading-relaxed text-muted-foreground",
  description:
    "m-0 max-w-[42ch] text-sm font-normal leading-relaxed whitespace-pre-line text-muted-foreground",
  // Leave the last row clear of the fixed portfolio assistant and navigation on narrow screens.
  dockSpace: "pb-[calc(10.5rem+env(safe-area-inset-bottom))] lg:pb-0",
  groupTitle: "m-0 text-xs font-semibold tracking-[0.08em] uppercase wrap-anywhere text-foreground",
  inner: "mx-auto w-[min(1200px,calc(100%-clamp(2rem,8vw,5rem)))]",
  link: "inline-flex min-h-8 max-w-full items-center gap-xs text-sm wrap-anywhere text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline",
  linkList: "m-0 mt-sm grid list-none gap-0 p-0",
  main: "grid grid-cols-2 gap-x-(--spacing-lg) gap-y-(--spacing-xl) py-xl @min-[48rem]:grid-cols-12 @min-[48rem]:py-(--spacing-2xl)",
  /** Slots 2 and 3: titled link columns, two per row on phones and 2 of 12 columns each above. */
  navigation:
    "col-span-full grid min-w-0 grid-cols-2 gap-x-(--spacing-lg) gap-y-(--spacing-xl) @min-[48rem]:gap-x-(--spacing-lg)",
  navigationSpan: {
    0: "",
    1: "@min-[48rem]:col-span-2 @min-[48rem]:grid-cols-1",
    2: "@min-[48rem]:col-span-4 @min-[48rem]:grid-cols-2",
    3: "@min-[48rem]:col-span-6 @min-[48rem]:grid-cols-3",
    4: "@min-[48rem]:col-span-8 @min-[48rem]:grid-cols-4",
  },
  root: "@container print:hidden border-t border-border/70 bg-card text-foreground [&_a]:rounded-sm [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-ring",
  settings: "flex flex-wrap items-center gap-(--spacing-md)",
} as const;
