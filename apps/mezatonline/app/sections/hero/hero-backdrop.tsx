import type { ReactNode } from "react";

import { cn } from "cn";

export function HeroBackdrop({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative rounded-none", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_90%_70%_at_8%_-8%,color-mix(in_oklab,var(--primary)_16%,transparent),transparent_58%)]"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
