"use client";

import { Fragment } from "react";

import { ChevronDown } from "lucide-react";

import { IconButton } from "../../actions/icon-button/IconButton";
import { StudioButton } from "../../actions/studio-button";
import { Avatar, AvatarFallback, AvatarImage } from "../../core/avatar";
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
import type { ProfileMenuIdentityProps, ProfileMenuProps } from "./types";

export function ProfileMenu({
  avatarSrc,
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
              <ProfileMenuAvatar
                className={profileMenuStyles.avatar}
                initials={initials}
                src={avatarSrc}
              />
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
              <ProfileMenuAvatar
                className={profileMenuStyles.avatar}
                initials={initials}
                src={avatarSrc}
              />
            </IconButton>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className={profileMenuStyles.panel}
          collisionPadding={12}
          sideOffset={10}
        >
          <DropdownMenuLabel className="p-0">
            <ProfileMenuIdentity
              avatarSrc={avatarSrc}
              initials={initials}
              subtitle={subtitle}
              title={title}
            />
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

export function ProfileMenuIdentity({
  avatarSrc,
  initials,
  subtitle,
  title,
}: ProfileMenuIdentityProps) {
  return (
    <div className={profileMenuStyles.identity} data-slot="profile-menu-identity">
      <ProfileMenuAvatar
        className={profileMenuStyles.avatarLarge}
        initials={initials}
        src={avatarSrc}
      />
      <span className={profileMenuStyles.name}>
        <strong>{title}</strong>
        {subtitle ? <span>{subtitle}</span> : null}
      </span>
    </div>
  );
}

function ProfileMenuAvatar({
  className,
  initials,
  src,
}: {
  className: string;
  initials: string;
  src?: string;
}) {
  return (
    <Avatar aria-hidden="true" className={className}>
      {src ? <AvatarImage alt="" className="object-cover" src={src} /> : null}
      <AvatarFallback className="bg-transparent text-[length:inherit] text-inherit">
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
