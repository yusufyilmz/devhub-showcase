import type { ComponentProps, ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { AccountIdentity } from "../account-identity";
import { navigationMenuShadow } from "../menu-styles";
import { ProfileMenuBackdrop } from "./ProfileMenuBackdrop";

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
        "relative isolate flex max-w-full flex-col gap-s overflow-hidden rounded-2xl border border-border bg-popover p-sm text-popover-foreground",
        navigationMenuShadow,
        viewport === "desktop" ? "w-80" : "max-h-[calc(100dvh-var(--spacing-lg))] w-full",
        className,
      )}
      data-slot="profile-menu"
      data-viewport={viewport}
      {...props}
    >
      <ProfileMenuBackdrop className="-z-10" />
      <div
        className={cn(
          "flex min-h-0 flex-col gap-s [&>*]:shrink-0",
          viewport === "mobile" && "overflow-y-auto overscroll-contain",
        )}
        data-slot="profile-menu-body"
      >
        <div className="flex shrink-0 flex-col items-center gap-s p-sm text-center">
          <AccountIdentity
            avatar={{
              className: "size-16 text-[length:calc(1.625rem*var(--text-scale))] leading-none",
              initials,
              src: imageSrc,
            }}
            className="max-w-full gap-xs leading-normal"
            name={name}
            nameClassName="text-lg leading-tight font-semibold"
            subtitle={handle}
          />
        </div>
        {children}
      </div>
      {footer ? (
        <div className="shrink-0 border-t border-border pt-xs" data-slot="profile-menu-footer">
          {footer}
        </div>
      ) : null}
    </section>
  );
}
