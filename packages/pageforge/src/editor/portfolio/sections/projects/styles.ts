export const projectFormStyles = {
  description: "grid min-w-0 gap-xs text-sm font-medium",
  element1:
    "grid min-w-0 gap-md rounded-xl border border-border/75 bg-card p-md text-card-foreground sm:p-lg",
} as const;

export const projectItemStyles = {
  element1:
    "project-card h-full overflow-hidden text-card-foreground [&_.reveal-heading_.work-media]:mb-md [&_.reveal-heading_.work-media_img]:aspect-video [&_.reveal-heading_.work-media_img]:object-cover [&_.reveal-heading_h3]:text-xl [&_.reveal-heading_h3]:tracking-tight",
  element2: "reveal-subtitle mt-xs text-sm text-muted-foreground",
  element3:
    "reveal-description [font-size:13px] [line-height:1.8] [color:var(--muted-foreground)] [white-space:pre-line]",
  element4: "flex flex-wrap gap-2 mt-4",
  element5: "flex flex-wrap gap-x-md gap-y-s mt-5",
  element6:
    "text-foreground underline decoration-border underline-offset-4 hover:decoration-current",
  element7:
    "text-foreground underline decoration-border underline-offset-4 hover:decoration-current",
  element8: "reveal-credit [margin-top:20px] [font-size:11px] [color:var(--muted-foreground)]",
} as const;

export const projectListStyles = {
  element1: "animate-mount",
  element2: "bg-transparent",
  element3: "text-textColor-light",
  element4: "flex flex-col gap-2",
  element5:
    "flex items-center gap-1 text-sm text-main-light-slate hover:underline hover:text-button-primary transition-colors duration-200",
  element6: "w-4 h-4 text-main-light-slate",
} as const;
