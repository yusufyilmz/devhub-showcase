"use client";

import { Fragment } from "react";

import { ChevronDown } from "lucide-react";

import { IconButton } from "../../actions/icon-button/IconButton";
import { StudioButton } from "../../actions/studio-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../core/dropdown-menu";
import { LogOutIcon } from "../../icons";
import { profileMenuStyles } from "./styles";
import type { ProfileMenuProps } from "./types";

export function ProfileMenu({
  failure,
  groups,
  initials,
  layout = "compact",
  menuLabel = "Profile menu",
  signOut,
  subtitle,
  title,
}: ProfileMenuProps) {
  const visibleGroups = groups.filter((group) => group.items.length > 0);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          {layout === "full" ? (
            <StudioButton
              aria-label={menuLabel}
              className={profileMenuStyles.triggerFull}
              type="button"
              variant="unstyled"
            >
              <span aria-hidden="true" className={profileMenuStyles.avatar}>
                {initials}
              </span>
              <span className={profileMenuStyles.triggerText}>
                <span className="text-sm font-medium text-foreground">{title}</span>
                {subtitle ? (
                  <span className="text-xs text-muted-foreground">{subtitle}</span>
                ) : null}
              </span>
              <ChevronDown aria-hidden="true" className="size-4 text-foreground" />
            </StudioButton>
          ) : (
            <IconButton
              aria-label={menuLabel}
              className={profileMenuStyles.trigger}
              variant="outline"
            >
              <span aria-hidden="true" className={profileMenuStyles.avatar}>
                {initials}
              </span>
            </IconButton>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className={profileMenuStyles.panel}
          collisionPadding={12}
          sideOffset={10}
        >
          <DropdownMenuLabel className={profileMenuStyles.identity}>
            <span aria-hidden="true" className={profileMenuStyles.avatarLarge}>
              {initials}
            </span>
            <span className={profileMenuStyles.name}>
              <strong>{title}</strong>
              {subtitle ? <span>{subtitle}</span> : null}
            </span>
          </DropdownMenuLabel>
          {visibleGroups.map((group, index) => (
            <Fragment key={group.id}>
              {index > 0 ? <DropdownMenuSeparator className={profileMenuStyles.separator} /> : null}
              {group.label ? (
                <DropdownMenuLabel className={profileMenuStyles.heading}>
                  {group.label}
                </DropdownMenuLabel>
              ) : null}
              <DropdownMenuGroup>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <DropdownMenuItem
                      asChild
                      className={profileMenuStyles.item}
                      key={`${item.href}:${item.label}`}
                    >
                      <a href={item.href}>
                        {Icon ? <Icon aria-hidden="true" /> : null}
                        {item.label}
                      </a>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuGroup>
            </Fragment>
          ))}
          {signOut ? (
            <>
              {visibleGroups.length > 0 ? (
                <DropdownMenuSeparator className={profileMenuStyles.separator} />
              ) : null}
              <DropdownMenuItem
                className={profileMenuStyles.signOut}
                disabled={signOut.busy}
                onSelect={() => signOut.onSignOut()}
                variant="destructive"
              >
                <LogOutIcon aria-hidden="true" />
                {signOut.busy
                  ? (signOut.pendingLabel ?? "Signing out…")
                  : (signOut.label ?? "Sign out")}
              </DropdownMenuItem>
            </>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
      {failure ? <span role="alert">{failure}</span> : null}
    </>
  );
}
