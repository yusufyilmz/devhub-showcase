import { cn } from "@shared/theme/cn";

/** Floating scroll controls: a faint, see-through brushed metal that barely covers the content. */
export const scrollControl = cn(
  "rounded-full border border-muted-foreground/15 text-muted-foreground backdrop-blur-sm",
  "bg-[linear-gradient(145deg,color-mix(in_srgb,var(--muted-foreground)_14%,transparent),color-mix(in_srgb,var(--card)_35%,transparent)_48%,color-mix(in_srgb,var(--muted-foreground)_9%,transparent))]",
  "hover:border-muted-foreground/35 hover:bg-muted-foreground/10 hover:text-foreground",
);
