import { cn } from "cn";

export function scrollToTopClassName(visible: boolean, iconOnly: boolean): string {
  return cn(
    "fixed end-md bottom-[max(var(--spacing-md),env(safe-area-inset-bottom))] z-40 border-border/75 bg-card text-card-foreground shadow-sm motion-safe:transition-opacity",
    iconOnly ? "size-9 p-0 pointer-coarse:size-11" : "h-10 rounded-full px-sm",
    visible ? "opacity-100" : "pointer-events-none opacity-0",
  );
}
