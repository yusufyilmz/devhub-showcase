export const scrollButtonStyles = {
  element1:
    "pointer-events-none fixed inset-x-0 bottom-[max(var(--spacing-md),env(safe-area-inset-bottom))] z-50 flex justify-center",
  element2:
    "pointer-events-auto size-9 border-border/75 bg-card text-card-foreground shadow-sm hover:bg-muted pointer-coarse:size-11 [&_svg]:size-4",
} as const;
