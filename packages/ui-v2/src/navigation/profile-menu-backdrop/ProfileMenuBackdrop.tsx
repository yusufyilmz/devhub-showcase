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
      <div className="size-full bg-radial-[ellipse_80%_100%_at_top] from-primary/36 to-transparent" />
    </div>
  );
}
