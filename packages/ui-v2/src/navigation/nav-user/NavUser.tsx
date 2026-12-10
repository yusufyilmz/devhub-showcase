"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { ChevronsUpDown } from "lucide-react";

import { Avatar } from "../../feedback/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../overlays/dropdown-menu";

export type NavUserProps = {
  /** Person's name, shown on the trigger and in the menu header. */
  name: ReactNode;
  /** Email or secondary line shown under the name. */
  email: ReactNode;
  /** Short initials for the avatar, such as "AL". */
  initials: string;
  /** Profile image. Replaces the initials when set. */
  src?: string;
  /** Shows the presence dot on the avatar. */
  showBadge?: boolean;
  /** Account menu items, such as "Profile" or "Sign out". */
  children?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

/** The signed-in person's row at the foot of a sidebar. It opens an account menu upward. */
export function NavUser({
  name,
  email,
  initials,
  src,
  showBadge = false,
  children,
  open,
  defaultOpen,
  onOpenChange,
  className,
}: NavUserProps) {
  return (
    <DropdownMenu defaultOpen={defaultOpen} onOpenChange={onOpenChange} open={open}>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            "flex w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg p-1.5 text-left outline-none transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring data-[state=open]:bg-muted",
            className,
          )}
          data-slot="nav-user"
          type="button"
        >
          <Avatar alt="" initials={initials} showBadge={showBadge} src={src} />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm leading-4 font-medium text-foreground">{name}</span>
            <span className="truncate text-xs leading-4 text-muted-foreground">{email}</span>
          </span>
          <ChevronsUpDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-60" side="top">
        <DropdownMenuLabel className="flex items-center gap-2 font-normal">
          <Avatar alt="" initials={initials} src={src} />
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-sm leading-4 font-medium text-foreground">{name}</span>
            <span className="truncate text-xs leading-4 text-muted-foreground">{email}</span>
          </span>
        </DropdownMenuLabel>
        {children ? <DropdownMenuSeparator /> : null}
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
