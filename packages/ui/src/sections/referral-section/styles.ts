export const referralItemStyles = {
  card: "m-0 flex h-full min-w-0 flex-col gap-md border-border/70 p-md text-card-foreground sm:p-lg",
  quote: "m-0 grid gap-s text-lg leading-relaxed whitespace-pre-wrap wrap-anywhere",
} as const;

export const referralSectionStyles = {
  grid: "m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,21rem),1fr))] gap-md p-0",
  section: "referral-section",
} as const;
