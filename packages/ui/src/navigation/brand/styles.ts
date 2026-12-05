export const brandStyles = {
  element1:
    "home-brand inline-flex min-w-0 shrink-0 items-center gap-2.5 rounded-md text-primary no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
  element2: "home-brand-light font-normal",
  mark: "size-8 shrink-0 max-[760px]:size-7",
  /** Unchanged from the original portfolio navbar mark. */
  ownerWordmark:
    "brand-mark inline-flex shrink-0 items-baseline rounded-sm text-[32px] leading-none font-[750] tracking-[-0.12em] text-foreground no-underline! focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
  wordmark:
    "text-[19px] leading-none font-[650] tracking-[-0.04em] text-foreground max-[760px]:text-[17px]",
  wordmarkDot: "text-primary",
  wordmarkLarge:
    "inline-flex shrink-0 items-baseline rounded-sm text-3xl leading-none font-bold tracking-tight text-foreground no-underline! hover:opacity-80",
} as const;
