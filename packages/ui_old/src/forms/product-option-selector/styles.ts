export const productOptionStyles = {
  label: "inline-flex w-32 max-w-full min-w-0",
  surface:
    "inline-flex min-h-[43px] w-full min-w-0 cursor-pointer items-center justify-center gap-s rounded-md border border-muted-foreground bg-card px-sm py-s text-center text-sm text-card-foreground peer-checked:border-primary peer-checked:bg-primary/15 peer-focus-visible:border-primary peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-primary peer-disabled:cursor-not-allowed peer-disabled:border-border peer-disabled:opacity-50",
  swatch: "size-[15px] shrink-0 rounded-full border border-border",
} as const;

export const productOptionSelectorStyles = {
  description: "mb-sm text-xs text-muted-foreground",
  group: "m-0 min-w-0 border-0 p-0",
  label: "mb-sm p-0 font-semibold text-sm leading-tight",
  options: "flex flex-wrap gap-s",
  panel:
    "w-full max-w-[27.5rem] min-w-0 rounded-md border border-border bg-card p-md text-card-foreground",
} as const;
