export const galleryLightboxStyles = {
  caption: "flex min-w-0 items-center justify-between gap-(--spacing-lg)",
  captionText: "flex min-w-0 flex-1 flex-col gap-(--spacing-s)",
  counter:
    "rounded-full bg-muted px-(--spacing-sm) py-(--spacing-s) font-mono text-xs text-muted-foreground tabular-nums",
  dialog:
    "min-w-0 gap-(--spacing-sm) rounded-2xl border-border/75 p-(--spacing-md) sm:max-w-[min(45rem,calc(100%-2rem))] sm:gap-(--spacing-md) sm:p-(--spacing-lg)",
  label: "min-w-0 flex-1 truncate font-mono text-xs font-medium text-muted-foreground",
  layout: "grid min-w-0 grid-cols-1 gap-(--spacing-sm) sm:gap-(--spacing-md)",
  nav: "flex h-11 items-center justify-between gap-(--spacing-s) sm:pointer-events-none sm:z-10 sm:col-start-1 sm:row-start-2 sm:h-10 sm:self-center sm:px-(--spacing-md)",
  navButton: "rounded-full sm:pointer-events-auto",
  stage:
    "col-start-1 row-start-2 grid min-h-0 min-w-0 place-items-center overflow-auto rounded-xl bg-muted [&>iframe]:h-[min(55dvh,32rem)] [&>iframe]:w-full [&>.example-preview-viewport]:h-[min(55dvh,32rem)] [&>img]:max-h-[50dvh] [&>img]:w-full [&>img]:object-contain",
  title: "text-lg leading-tight font-semibold sm:text-xl",
  toolbar: "flex h-11 items-center justify-between gap-(--spacing-s) sm:h-10",
} as const;

/** Dialog width per lightbox size; matches the former shared dialog sizes. */
export const galleryLightboxSizes = {
  lg: "sm:max-w-[min(56rem,calc(100%-2rem))]",
  md: "sm:max-w-lg",
  sm: "sm:max-w-sm",
} as const;
