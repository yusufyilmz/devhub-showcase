import type { LucideIcon } from "lucide-react";

import { cn } from "@mystudio/ui/cn";

const sizes = { 16: "size-4", 20: "size-5", 24: "size-6" } as const;

export function DecorativeIcon({
  className,
  icon: Icon,
  size = 16,
}: {
  className?: string;
  icon: LucideIcon;
  size?: keyof typeof sizes;
}) {
  return (
    <Icon
      aria-hidden="true"
      className={cn("pointer-events-none shrink-0", sizes[size], className)}
      focusable="false"
    />
  );
}
