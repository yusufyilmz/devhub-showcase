export const variants = {
  brand: "border-primary/35 bg-primary/10 [--tag-shine-color:var(--primary)]",
  danger: "border-destructive/35 bg-destructive/10 [--tag-shine-color:var(--destructive)]",
  info: "border-sky-500/35 bg-sky-500/10 [--tag-shine-color:var(--color-sky-500)]",
  neutral: "border-border bg-foreground/5",
  success: "border-emerald-500/35 bg-emerald-500/10 [--tag-shine-color:var(--color-emerald-500)]",
  warning: "border-amber-500/40 bg-amber-500/10 [--tag-shine-color:var(--color-amber-500)]",
} as const;

export const sizes = {
  l: "px-sm py-1.5 text-sm",
  m: "px-s py-1 text-xs",
  s: "px-1.5 py-0.5 text-xs",
} as const;

export const tagStyles = {
  base: "relative inline-flex max-w-full min-w-0 items-center gap-xs rounded-full border leading-snug font-medium text-foreground shadow-[inset_0_1px_color-mix(in_srgb,currentColor_7%,transparent)] motion-safe:transition-colors",
  interactive: "hover:border-ring/70",
  label:
    "min-w-0 rounded-full cursor-pointer text-start wrap-anywhere focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  remove:
    "inline-grid size-6 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  selected: "border-primary/45 bg-primary/15",
  unselected: "border-border bg-background text-muted-foreground",
} as const;
