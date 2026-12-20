"use client";

import { Fragment } from "react";

import { LogOut } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../overlays/dropdown-menu";
import { cn } from "../../styles/cn";
import { AccountIdentity } from "../account-identity";
import { navigationMenuShadow } from "../menu-styles";
import { ProfileMenuBackdrop } from "./ProfileMenuBackdrop";
import type { ProfileMenuPanelProps, ProfileMenuProps } from "./types";
import { UserMenuTrigger } from "./UserMenuTrigger";

export type { ProfileMenuProps } from "./types";

/** Opens a profile dropdown with grouped links and an optional sign-out action.
 * Use presentation="panel" to embed the identity and custom children directly.
 */
export function ProfileMenu({
  presentation = "dropdown",
  groups = [],
  signOut,
  children,
  footer,
  "aria-label": ariaLabel = "Profile menu",
  ...props
}: ProfileMenuProps) {
  if (presentation === "panel") {
    return (
      <ProfileMenuPanel {...props} aria-label={ariaLabel} footer={footer}>
        {children}
      </ProfileMenuPanel>
    );
  }

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <UserMenuTrigger
          aria-label={props.initials ? `${ariaLabel}, ${props.initials}` : ariaLabel}
          className="size-[40px] shrink-0 justify-center p-0 [&_[data-slot=avatar]]:size-[32px]"
          imageSrc={props.imageSrc}
          initials={props.initials}
          layout="compact"
          name={props.name}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="max-w-[calc(100vw-1.5rem)] border-none bg-transparent p-0 shadow-none"
        collisionPadding={12}
        sideOffset={10}
      >
        <ProfileMenuPanel
          role="group"
          {...props}
          aria-label={ariaLabel}
          className={cn("max-h-(--radix-dropdown-menu-content-available-height)", props.className)}
          footer={
            signOut ? (
              <>
                {footer}
                <DropdownMenuItem
                  destructive
                  disabled={signOut.disabled}
                  icon={<LogOut aria-hidden="true" />}
                  onSelect={signOut.onSelect}
                >
                  {signOut.label}
                </DropdownMenuItem>
              </>
            ) : (
              footer
            )
          }
        >
          {groups
            .filter((group) => group.items.length > 0)
            .map((group, index) => (
              <Fragment key={group.id}>
                {index > 0 && <DropdownMenuSeparator />}
                <DropdownMenuGroup aria-label={group.label}>
                  {group.label && <DropdownMenuLabel>{group.label}</DropdownMenuLabel>}
                  {group.items.map(({ href, icon: Icon, label }) => (
                    <DropdownMenuItem asChild key={href}>
                      <a href={href}>
                        {Icon && <Icon aria-hidden="true" />}
                        {label}
                      </a>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </Fragment>
            ))}
          {children}
        </ProfileMenuPanel>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ProfileMenuPanel({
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
}: ProfileMenuPanelProps) {
  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "relative isolate flex max-w-full flex-col gap-s overflow-hidden rounded-2xl border border-border bg-popover p-sm text-popover-foreground",
        "[&_[data-slot=menu-item]]:shadow-none",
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
        className="flex min-h-0 flex-col gap-s overflow-y-auto overscroll-contain [&>*]:shrink-0"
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
