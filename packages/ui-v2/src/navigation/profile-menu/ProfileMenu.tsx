import type { ComponentProps } from "react";

import { cn } from "cn";

import { Avatar } from "../../feedback/avatar";
import { ProfileMenuBackdrop } from "../profile-menu-backdrop";

export type ProfileMenuProps = ComponentProps<"div"> & {
  name: string;
  /** Handle shown under the name, such as "@handle". */
  handle?: string;
  /** Initials shown when no image is given. */
  initials: string;
  imageSrc?: string;
  /** `desktop` is a fixed-width popover panel; `mobile` fills its container. */
  viewport?: "desktop" | "mobile";
  /** Accessible name of the menu region. */
  "aria-label"?: string;
};

/**
 * The profile panel: identity header, then the menu items passed as children.
 * Compose sections by leaving items out, so each product decides what it shows.
 */
export function ProfileMenu({
  className,
  name,
  handle,
  initials,
  imageSrc,
  viewport = "desktop",
  children,
  "aria-label": ariaLabel = "Profile menu",
  ...props
}: ProfileMenuProps) {
  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-sm",
        viewport === "desktop" ? "w-72" : "w-full",
        className,
      )}
      data-slot="profile-menu"
      data-viewport={viewport}
      {...props}
    >
      <div className="relative flex flex-col items-center gap-2 px-(--spacing-md) pt-(--spacing-lg) pb-(--spacing-sm) text-center">
        <ProfileMenuBackdrop />
        <Avatar initials={initials} size="lg" src={imageSrc} />
        <div className="relative flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold text-foreground">{name}</span>
          {handle ? <span className="truncate text-xs text-muted-foreground">{handle}</span> : null}
        </div>
      </div>
      <div className="flex flex-col gap-0.5 p-(--spacing-xs)">{children}</div>
    </section>
  );
}
