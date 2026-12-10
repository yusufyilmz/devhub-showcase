import type { ComponentProps } from "react";

import { cn } from "cn";

/** Decorative theme glow behind the profile identity. Shared by the desktop and mobile menus. */
export function ProfileMenuBackdrop({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 -top-12 h-48 overflow-hidden",
        className,
      )}
      data-slot="profile-menu-backdrop"
      {...props}
    >
      <div className="absolute left-1/2 top-1/2 size-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
    </div>
  );
}
