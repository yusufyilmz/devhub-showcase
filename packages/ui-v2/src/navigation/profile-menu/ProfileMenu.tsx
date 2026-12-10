import type { ComponentProps } from "react";

import { cn } from "cn";

import { Avatar } from "../../feedback/avatar";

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
        "flex flex-col overflow-hidden rounded-[calc(26px*var(--radius-scale,1))] border border-border bg-popover p-1.5 text-popover-foreground",
        "bg-[radial-gradient(ellipse_125%_225px_at_top,color-mix(in_srgb,var(--primary)_28%,transparent),transparent)] shadow-[0_16px_44px_color-mix(in_srgb,var(--foreground)_18%,transparent)]",
        viewport === "desktop" ? "w-72" : "w-full",
        className,
      )}
      data-slot="profile-menu"
      data-viewport={viewport}
      {...props}
    >
      <div className="flex flex-col items-center gap-2.5 px-3 pt-5 pb-4 text-center">
        <Avatar
          className="size-[72px] text-[26px] leading-none"
          initials={initials}
          src={imageSrc}
        />
        <div className="flex min-w-0 max-w-full flex-col gap-0.5">
          <span className="truncate text-sm font-bold text-foreground">{name}</span>
          {handle ? <span className="truncate text-xs text-muted-foreground">{handle}</span> : null}
        </div>
      </div>
      <div className="flex flex-col gap-0.5">{children}</div>
    </section>
  );
}
