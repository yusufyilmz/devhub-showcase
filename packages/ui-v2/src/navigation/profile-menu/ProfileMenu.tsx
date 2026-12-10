import type { ComponentProps, ReactNode } from "react";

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
  /** Account actions kept visible below the destination list on mobile. */
  footer?: ReactNode;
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
  footer,
  viewport = "desktop",
  children,
  "aria-label": ariaLabel = "Profile menu",
  ...props
}: ProfileMenuProps) {
  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "relative isolate flex max-w-full flex-col overflow-hidden rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg",
        viewport === "desktop" ? "w-80" : "max-h-[calc(100dvh-var(--spacing-lg))] w-full",
        className,
      )}
      data-slot="profile-menu"
      data-viewport={viewport}
      {...props}
    >
      <ProfileMenuBackdrop className="-z-10" />
      <div className="flex shrink-0 flex-col items-center gap-2.5 px-3 pt-5 pb-4 text-center">
        <Avatar
          className="size-[72px] text-[26px] leading-none"
          initials={initials}
          src={imageSrc}
        />
        <div className="flex min-w-0 max-w-full flex-col gap-0.5">
          <span className="truncate text-lg font-semibold text-foreground">{name}</span>
          {handle ? <span className="truncate text-xs text-muted-foreground">{handle}</span> : null}
        </div>
      </div>
      <div
        className={cn(
          "flex min-h-0 flex-col gap-0.5",
          viewport === "mobile" && "overflow-y-auto overscroll-contain",
        )}
        data-slot="profile-menu-body"
      >
        {children}
      </div>
      {footer ? (
        <div className="shrink-0 border-t border-border pt-1" data-slot="profile-menu-footer">
          {footer}
        </div>
      ) : null}
    </section>
  );
}
