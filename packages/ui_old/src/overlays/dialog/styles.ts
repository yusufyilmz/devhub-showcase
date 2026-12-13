import { cn } from "cn";

const dialogStyles = {
  dialogContent:
    "fixed top-1/2 left-1/2 z-[300] grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 max-h-[calc(100dvh-2rem)] gap-(--spacing-sm) overflow-y-auto rounded-xl border border-border bg-card p-(--spacing-lg) shadow-lg duration-200 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:max-w-lg",
  dialogDescription: "text-sm leading-5 wrap-anywhere text-muted-foreground",
  dialogFooter: "flex flex-col-reverse gap-s sm:flex-row sm:justify-end",
  dialogHeader: "flex flex-col gap-s pe-10 text-left",
  dialogOverlay:
    "fixed inset-0 z-[300] bg-black/40 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
  dialogTitle: "text-xl leading-[26px] font-semibold wrap-anywhere",
  element1:
    "absolute end-sm top-sm grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:size-4",
  element2: "sr-only",
  sizes: {
    lg: "sm:max-w-[min(56rem,calc(100%-2rem))]",
    md: "sm:max-w-lg",
    sm: "sm:max-w-sm",
  },
} as const;

export const radixDialogStyles = {
  ...dialogStyles,
  dialogOverlay: cn(dialogStyles.dialogOverlay, "bg-black/50"),
} as const;
