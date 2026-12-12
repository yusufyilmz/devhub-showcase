"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, type ReactNode } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@shared/ui_old/dropdown-menu";
import type { LucideIcon } from "lucide-react";

import { Button } from "../../components/button";
import { DecorativeIcon } from "../../components/decorative-icon";

const profileMenuStyles = {
  avatar:
    "grid size-8 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--foreground)_10%,var(--card))] text-xs leading-none font-bold text-foreground",
  avatarLarge:
    "grid size-[72px] shrink-0 place-items-center rounded-full border border-[color-mix(in_srgb,var(--primary-foreground)_30%,transparent)] bg-primary text-[26px] leading-none font-bold text-primary-foreground shadow-[0_6px_24px_color-mix(in_srgb,var(--primary)_22%,transparent)]",
  heading:
    "px-2.5 pt-1.5 pb-0.5 text-[11px] font-semibold tracking-[0.06em] text-muted-foreground uppercase",
  identity: "grid justify-items-center gap-2.5 px-3 pt-5 pb-4 text-center",
  name: "grid min-w-0 gap-0.5 [&_>_span]:truncate [&_>_span]:text-xs [&_>_span]:whitespace-nowrap [&_>_span]:text-muted-foreground",
  panel: "w-[min(18rem,calc(100vw-24px))] min-w-0",
  trigger:
    "size-10 shrink-0 rounded-full border border-border bg-card p-[3px] text-primary shadow-none transition-colors duration-200 hover:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-[state=open]:border-primary motion-reduce:transition-none",
} as const;

export type ProfileMenuLink = {
  href: string;
  icon?: LucideIcon;
  label: string;
};

export type ProfileMenuGroup = {
  id: string;
  items: readonly ProfileMenuLink[];
  label?: string;
};

/** Account menu adapted from DevHub Showcase `navigation/profile-menu`. */
export function ProfileMenu({
  groups,
  initials,
  menuLabel,
  signOut,
  subtitle,
  title,
}: {
  groups: readonly ProfileMenuGroup[];
  initials: string;
  menuLabel: string;
  signOut?: ReactNode;
  subtitle?: string;
  title: string;
}) {
  const visibleGroups = groups.filter((group) => group.items.length > 0);
  const pathname = usePathname();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label={menuLabel}
          className={profileMenuStyles.trigger}
          size="icon"
          variant="outline"
        >
          <span aria-hidden="true" className={profileMenuStyles.avatar}>
            {initials}
          </span>
        </Button>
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
            {index > 0 ? <DropdownMenuSeparator /> : null}
            {group.label ? (
              <DropdownMenuLabel className={profileMenuStyles.heading}>
                {group.label}
              </DropdownMenuLabel>
            ) : null}
            <DropdownMenuGroup>
              {group.items.map((item) => (
                <DropdownMenuItem asChild key={`${item.href}:${item.label}`}>
                  <Link
                    aria-current={
                      !item.href.includes("#") && pathname === item.href.split("?")[0]
                        ? "page"
                        : undefined
                    }
                    className="min-h-10 rounded-sm transition-colors duration-150 motion-reduce:transition-none aria-[current=page]:font-semibold"
                    href={item.href}
                  >
                    {item.icon ? <DecorativeIcon icon={item.icon} /> : null}
                    {item.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </Fragment>
        ))}
        {signOut ? (
          <>
            {visibleGroups.length > 0 ? <DropdownMenuSeparator /> : null}
            {signOut}
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
