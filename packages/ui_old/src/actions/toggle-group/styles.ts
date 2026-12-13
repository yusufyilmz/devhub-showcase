export const toggleGroupStyles = {
  toggleGroup:
    "group/toggle-group inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-border bg-card p-1 data-disabled:opacity-50 data-[variant=outline]:bg-muted/55",
  toggleGroupItem:
    "h-auto min-h-9 max-w-full flex-1 rounded-md border-transparent px-sm py-1.5 text-center leading-snug wrap-anywhere whitespace-normal text-foreground focus-visible:z-10 data-[state=on]:border-primary data-[state=on]:bg-muted group-data-disabled/toggle-group:disabled:opacity-100 pointer-coarse:min-h-11 data-[size=sm]:min-h-8 data-[size=lg]:min-h-10",
} as const;
